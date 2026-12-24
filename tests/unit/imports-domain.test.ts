import { describe, expect, it } from 'vitest';
import {
  IMPORT_MAX_CHARS,
  applyImportBatch,
  createImportBatch,
  editImportItem,
  existingRecordImportKey,
  importCsvTemplate,
  importDedupeKey,
  importedRecordInUse,
  isImportReviewExpired,
  matchCanonicalSkill,
  normalizeImportDate,
  parseCsv,
  parseImport,
  planImportCommit,
  reviewImportItems,
  undoImportBatch,
} from '../../packages/domain/src/imports.js';
import { DomainError } from '../../packages/domain/src/core.js';

const NOW = '2026-11-27T12:00:00.000Z';
const skills = [
  { id: 's-ts', name: 'TypeScript', slug: 'typescript' },
  { id: 's-node', name: 'Node.js', slug: 'nodejs' },
];
const ctx = { existingKeys: new Set<string>(), skills, nowIso: NOW };

const codeOf = (fn: () => unknown) => {
  try {
    fn();
  } catch (err) {
    return err instanceof DomainError
      ? `${err.code}:${String((err.details as { reason?: string } | undefined)?.reason ?? '')}`
      : 'other';
  }
  return 'none';
};

describe('Import parsing (TS-08)', () => {
  it('reads RFC 4180 CSV: quotes, doubled quotes, CRLF, a byte-order mark, blank lines', () => {
    expect(parseCsv('﻿a,b\r\n"x, y","say ""hi"""\r\n\r\n"multi\nline",z')).toEqual([
      ['a', 'b'],
      ['x, y', 'say "hi"'],
      ['multi\nline', 'z'],
    ]);
    expect(codeOf(() => parseCsv('a\n"open'))).toBe('VALIDATION_FAILED:');
  });

  it('normalizes partial ISO dates and refuses impossible ones', () => {
    expect(normalizeImportDate('2021')).toBe('2021-01-01');
    expect(normalizeImportDate('2021-04')).toBe('2021-04-01');
    expect(normalizeImportDate('2021-02-29')).toBeNull();
    expect(normalizeImportDate('1850')).toBeNull();
    expect(normalizeImportDate('')).toBeNull();
  });

  it('reads the dates people and spreadsheets write, and never guesses between day and month', () => {
    for (const [said, date] of [
      ['April 2021', '2021-04-01'],
      ['Sept 2016', '2016-09-01'],
      ['Apr-21', '2021-04-01'], // Excel, from the template's own 2021-04
      ['Dec-98', '1998-12-01'],
      ['06/2019', '2019-06-01'],
      ['2021/4', '2021-04-01'],
      ['25/04/2021', '2021-04-25'],
      ['04/25/2021', '2021-04-25'],
      ['12 Apr 2021', '2021-04-12'],
      ['April 12th, 2021', '2021-04-12'],
      ['2021-04-12T00:00:00.000Z', '2021-04-12'],
    ]) {
      expect(normalizeImportDate(said), said).toBe(date);
    }
    for (const unclear of [
      '03/04/2021',
      '31/02/2021',
      '13/2021',
      'Marketing 2021',
      'May',
      '12-Apr',
      'summer 2019',
      '21',
      'Apr 2021 2022',
    ]) {
      expect(normalizeImportDate(unclear), unclear).toBeNull();
    }
  });

  it('takes "Present" as a job that goes on', () => {
    const { items } = parseImport(
      'csv_positions',
      'company,title,start_date,end_date\nAcme,Dev,2021-04,Present\nBeta,Dev,2019,2020\n'
    );
    expect(items.map((i) => i.payload)).toMatchObject([
      { isCurrent: true, endDate: null },
      { isCurrent: false, endDate: '2020-01-01' },
    ]);
  });

  it('asks about a date it cannot read instead of dropping it, until it is put right', () => {
    const batch = createImportBatch({
      ownerId: 'u',
      source: 'csv_education',
      parsed: parseImport(
        'csv_education',
        'institution,start_date,end_date\nCity,Autumn 2016,03/04/2019\nTown,2015,Present\n'
      ),
      nowIso: NOW,
    });
    const [city, town] = reviewImportItems(batch.items, ctx);
    expect(city).toMatchObject({
      suggested: 'skip',
      problem: 'Start date “Autumn 2016” is not clear. End date “03/04/2019” is not clear.',
    });
    expect(town.problem).toBeNull();
    const one = { itemId: batch.items[0].id, edit: { startDate: '2016-09' } };
    expect(codeOf(() => planImportCommit(batch, [one], ctx))).toBe('VALIDATION_FAILED:');
    const both = { ...one, edit: { ...one.edit, endDate: '2019-04' } };
    expect(planImportCommit(batch, [both], ctx).items[0].item).toEqual({
      id: batch.items[0].id,
      kind: 'education',
      payload: {
        institution: 'City',
        degree: null,
        field: null,
        startDate: '2016-09-01',
        endDate: '2019-04-01',
      },
    });
    const [cert] = parseImport('csv_certifications', 'name,issued_date\nCloud,soon\n').items;
    expect(reviewImportItems([cert], ctx)[0].problem).toBe('Issue date “soon” is not clear.');
  });

  it('never leaves half a character: the database would refuse the whole file', () => {
    const { items } = parseImport(
      'csv_positions',
      `company,title,description\nAcme,Dev,${'a'.repeat(2999)}😀 end\n`
    );
    expect(items[0].payload).toMatchObject({ description: 'a'.repeat(2999) });
    const broken = parseImport('json_resume', '{"skills":[{"name":"Type\\ud83dScript"}]}');
    expect(broken.items[0].payload).toEqual({ name: 'Type\uFFFDScript' });
  });

  it('reads a semicolon file from Excel, and counts entries that name nothing', () => {
    const { items, ignored } = parseImport(
      'csv_education',
      'institution;degree\nCity, North;BSc\n;MSc\n'
    );
    expect(items).toHaveLength(1);
    expect(items[0].payload).toMatchObject({ institution: 'City, North', degree: 'BSc' });
    expect(ignored).toEqual({ 'entries without a name': 1 });
  });

  it('every CSV template parses back to its example row', () => {
    for (const source of [
      'csv_positions',
      'csv_education',
      'csv_skills',
      'csv_certifications',
    ] as const) {
      expect(parseImport(source, importCsvTemplate(source)).items).toHaveLength(1);
    }
  });

  it('strips control characters, trims lengths and keeps only web links', () => {
    const { items } = parseImport(
      'csv_certifications',
      `name,url\n"Cert\u0007 A",javascript:alert(1)\n${'n'.repeat(400)},https://ok.example/c\n`
    );
    expect(items[0]).toMatchObject({ payload: { name: 'Cert A', url: null } });
    expect((items[1].payload as { name: string }).name).toHaveLength(200);
    expect((items[1].payload as { url: string }).url).toBe('https://ok.example/c');
  });

  it('refuses files over the limits with a message, and files with nothing to import', () => {
    expect(codeOf(() => parseImport('csv_skills', 'x'.repeat(IMPORT_MAX_CHARS + 1)))).toBe(
      'VALIDATION_FAILED:'
    );
    expect(codeOf(() => parseImport('json_resume', '[]'))).toBe('VALIDATION_FAILED:');
    expect(codeOf(() => parseImport('csv_skills', 'name\n'))).toBe('VALIDATION_FAILED:');
  });
});

describe('Import review and dedupe (TS-08, §10.1 rule 4)', () => {
  it('matches skills by name or slug, ignoring case and punctuation', () => {
    expect(matchCanonicalSkill('typescript', skills)).toBe('s-ts');
    expect(matchCanonicalSkill('Node JS', skills)).toBe('s-node');
    expect(matchCanonicalSkill('Cobol', skills)).toBeNull();
  });

  it('keys a stored role exactly as it keys the imported position it came from', () => {
    const [item] = parseImport(
      'csv_positions',
      'company,title,start_date\nAcme,Dev,2021-04-09\n'
    ).items;
    expect(
      existingRecordImportKey({
        kind: 'workHistory',
        companyName: 'ACME',
        title: 'dev',
        startDate: '2021-04-01',
      })
    ).toBe(importDedupeKey(item));
  });

  it('tells entries apart whose names are not in Latin letters', () => {
    const [first, second, again] = parseImport(
      'csv_positions',
      'company,title,start_date\nटाटा,अभियंता,2021-04\nइंफोसिस,प्रबंधक,2021-04\n टाटा ,अभियंता,2021-04\n'
    ).items.map((item) => importDedupeKey(item));
    expect(first).not.toBe(second);
    expect(again).toBe(first);
    expect(matchCanonicalSkill('编程', [{ id: 's-data', name: '数据', slug: 'data' }])).toBeNull();
    expect(matchCanonicalSkill('数据', [{ id: 's-data', name: '数据', slug: 'data' }])).toBe(
      's-data'
    );
  });

  it('suggests skipping what is broken, already there or listed twice (GAP-081)', () => {
    const { items } = parseImport(
      'csv_positions',
      'company,title,start_date\nAcme,Dev,2021-04\nAcme,Dev,2021-04\nB,C,\nOld,Dev,2019-01\n'
    );
    const existingKeys = new Set([importDedupeKey(items[3])!]);
    const review = reviewImportItems(items, { ...ctx, existingKeys });
    expect(review.map((r) => [r.suggested, r.duplicate, r.problem !== null])).toEqual([
      ['accept', false, false],
      ['skip', true, false],
      ['skip', false, true],
      ['skip', true, false],
    ]);
  });

  it('cleans an edit like a parsed entry and keeps the id and kind (GAP-081)', () => {
    const [item] = createImportBatch({
      ownerId: 'u1',
      source: 'csv_positions',
      parsed: parseImport('csv_positions', 'company,title,start_date\nAcme,Dev,2021-04\n'),
      nowIso: NOW,
    }).items;
    const edited = editImportItem(item, { title: '  Lead\u0000 Dev ', id: 'other', kind: 'skill' });
    expect(edited).toMatchObject({
      id: item.id,
      kind: 'position',
      payload: { company: 'Acme', title: 'Lead Dev', startDate: '2021-04-01' },
    });
  });

  it('does not let a duplicate or a broken entry be committed', () => {
    const batch = createImportBatch({
      ownerId: 'u1',
      source: 'csv_positions',
      parsed: parseImport('csv_positions', 'company,title,start_date\nAcme,Dev,2021-04\nB,C,\n'),
      nowIso: NOW,
    });
    const [ok, broken] = batch.items;
    expect(codeOf(() => planImportCommit(batch, [{ itemId: broken.id }], ctx))).toBe(
      'VALIDATION_FAILED:'
    );
    const existingKeys = new Set([importDedupeKey(ok)!]);
    expect(
      codeOf(() => planImportCommit(batch, [{ itemId: ok.id }], { ...ctx, existingKeys }))
    ).toBe('CONFLICT:profile_changed');
    const plan = planImportCommit(
      batch,
      [{ itemId: ok.id }, { itemId: broken.id, edit: { startDate: '2020' } }],
      ctx
    );
    expect(plan.items).toHaveLength(2);
    expect(plan.skipped).toBe(0);
    expect(codeOf(() => editImportItem(ok, { company: '', title: '' }))).toBe('VALIDATION_FAILED:');
  });
});

describe('Import lifecycle (TS-08)', () => {
  const batch = createImportBatch({
    ownerId: 'u1',
    source: 'csv_skills',
    parsed: parseImport('csv_skills', 'name\nTypeScript\n'),
    nowIso: NOW,
  });

  it('expires an unconfirmed import after its review window', () => {
    expect(isImportReviewExpired(batch, NOW)).toBe(false);
    expect(isImportReviewExpired(batch, '2026-12-04T12:00:00.000Z')).toBe(true);
    expect(
      codeOf(() => planImportCommit(batch, [], { ...ctx, nowIso: '2026-12-05T00:00:00.000Z' }))
    ).toBe('CONFLICT:review_expired');
  });

  it('undoes only inside the window, and never over records in use', () => {
    const applied = applyImportBatch(batch, [], NOW);
    expect(codeOf(() => planImportCommit(applied, [], ctx))).toBe('CONFLICT:not_reviewable');
    expect(undoImportBatch(applied, NOW, []).status).toBe('undone');
    expect(codeOf(() => undoImportBatch(applied, '2026-12-05T00:00:00.000Z', []))).toBe(
      'CONFLICT:undo_window_closed'
    );
    expect(codeOf(() => undoImportBatch(applied, NOW, ['e1']))).toBe('CONFLICT:records_in_use');
    expect(codeOf(() => undoImportBatch(batch, NOW, []))).toBe('CONFLICT:not_applied');
  });

  it('counts a record as in use once it is more than an imported claim', () => {
    const role = {
      kind: 'workHistory' as const,
      verificationStatus: 'unverified',
      references: 0,
      openEmailCheck: false,
    };
    expect(importedRecordInUse(role)).toBe(false);
    expect(importedRecordInUse({ ...role, references: 1 })).toBe(true);
    expect(importedRecordInUse({ ...role, openEmailCheck: true })).toBe(true);
    expect(importedRecordInUse({ ...role, emailVerifiedAt: NOW })).toBe(true);
    const claim = {
      kind: 'evidence' as const,
      status: 'pending',
      verificationLevel: 'unverified',
      attached: false,
    };
    expect(importedRecordInUse(claim)).toBe(false);
    expect(importedRecordInUse({ ...claim, attached: true })).toBe(true);
    expect(importedRecordInUse({ ...claim, verificationLevel: 'peer_reviewed' })).toBe(true);
    expect(importedRecordInUse({ ...claim, status: 'disputed' })).toBe(true);
  });
});
