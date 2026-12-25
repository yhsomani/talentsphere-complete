// Registry: F-112.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAction } from '../hooks/useAction.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { ApiError, apiJson, errorMessage } from '../lib/api.js';
import { formatDate } from '../lib/format.js';
import {
  Button,
  Check,
  ConfirmDialog,
  Input,
  LoadError,
  Loading,
  Notice,
  Page,
  Section,
  Select,
} from '../components/ui/index.js';

// Mirrors the API's import view (GET /api/v1/imports/:id, plan TS-08, ADR-033).
type Kind = 'position' | 'education' | 'skill' | 'certification';
interface ImportItemView {
  id: string;
  kind: Kind;
  payload: Record<string, string | boolean | null>;
  createdRef: { type: string; id: string } | null;
  review: {
    suggested: 'accept' | 'skip';
    duplicate: boolean;
    problem: string | null;
    skill: { id: string; name: string | null } | null;
  } | null;
}
interface ImportView {
  id: string;
  source: string;
  status: 'ready_for_review' | 'applied' | 'undone';
  ignored: Record<string, number>;
  reviewExpiresAt: string;
  undoUntil: string | null;
  counts: { total: number; suggestedAccept: number; duplicates: number; added: number };
  items: ImportItemView[];
}
interface ImportSummary {
  id: string;
  source: string;
  status: ImportView['status'];
  entries: number;
  added: number;
  createdAt: string;
  undoUntil: string | null;
}

const SOURCES = [
  { value: 'json_resume', label: 'JSON Resume file (.json)' },
  { value: 'csv_positions', label: 'Roles, from the TalentSphere CSV template' },
  { value: 'csv_education', label: 'Education, from the CSV template' },
  { value: 'csv_skills', label: 'Skills, from the CSV template' },
  { value: 'csv_certifications', label: 'Certifications, from the CSV template' },
];
const SOURCE_LABEL = Object.fromEntries(SOURCES.map((s) => [s.value, s.label.split(',')[0]]));

const SECTIONS: Array<{ kind: Kind; title: string }> = [
  { kind: 'position', title: 'Roles' },
  { kind: 'education', title: 'Education' },
  { kind: 'skill', title: 'Skills' },
  { kind: 'certification', title: 'Certifications' },
];

const text = (v: string | boolean | null | undefined) => (typeof v === 'string' ? v : '');

function describe(item: ImportItemView): { main: string; detail: string } {
  const p = item.payload;
  switch (item.kind) {
    case 'position':
      return {
        main: `${text(p.title) || 'Untitled role'} at ${text(p.company) || 'unknown company'}`,
        detail: p.startDate
          ? `${formatDate(text(p.startDate))} to ${p.isCurrent ? 'present' : formatDate(text(p.endDate))}`
          : 'No start date',
      };
    case 'education':
      return {
        main: [text(p.degree), text(p.field)].filter(Boolean).join(', ') || text(p.institution),
        detail: [
          text(p.institution),
          [p.startDate, p.endDate]
            .filter(Boolean)
            .map((d) => formatDate(text(d)))
            .join(' to '),
        ]
          .filter(Boolean)
          .join(', '),
      };
    case 'skill':
      return { main: item.review?.skill?.name ?? text(p.name), detail: '' };
    case 'certification':
      return {
        main: text(p.name),
        detail: [
          text(p.issuer),
          p.issuedDate ? `issued ${formatDate(text(p.issuedDate))}` : '',
          p.url ? 'link provided, not checked' : '',
        ]
          .filter(Boolean)
          .join(', '),
      };
  }
}

type DateField = 'startDate' | 'endDate' | 'issuedDate';
const DATE_FIELDS: Array<{ field: DateField; name: string }> = [
  { field: 'startDate', name: 'Start' },
  { field: 'endDate', name: 'End' },
  { field: 'issuedDate', name: 'Issue' },
];

/** The dates a person can put right here: the ones the problem says are missing or not clear. */
const datesToFix = (problem: string | null | undefined) =>
  DATE_FIELDS.filter(
    ({ name }) =>
      problem?.includes(`${name} date “`) || problem?.startsWith(`${name} date is missing`)
  );
/** The entries that a refused confirm names, each with its reason. */
const refusedEntries = (details: unknown): Record<string, string> => {
  const items = (details as { items?: unknown } | null | undefined)?.items;
  if (!Array.isArray(items)) return {};
  return Object.fromEntries(
    (items as Array<{ itemId?: unknown; problem?: unknown }>)
      .filter((i) => typeof i.itemId === 'string' && typeof i.problem === 'string')
      .map((i) => [i.itemId, i.problem])
  );
};
const entries = (n: number) => `${n} ${n === 1 ? 'entry' : 'entries'}`;
const isMonth = (value: string | undefined) => /^\d{4}-\d{2}$/.test(value ?? '');

/**
 * Import your history from a file you made or exported yourself (plan TS-08,
 * FR-PRF-019). Nothing reaches the profile until you confirm; every entry is
 * added as an unverified claim; an import can be undone for 7 days.
 */
export const ImportPage: React.FC = () => {
  usePageMeta('Import your history', 'Bring roles, education and skills in from a file.');
  const [source, setSource] = useState('json_resume');
  const [file, setFile] = useState<File | null>(null);
  const { run, isPending } = useAction();
  const reading = isPending('read');
  const committing = isPending('commit');
  const cancelling = isPending('cancel');
  // What the person is being asked to confirm, and why the last try failed.
  const [asking, setAsking] = useState<{ kind: 'cancel' } | { kind: 'undo'; id: string } | null>(
    null
  );
  const [askError, setAskError] = useState<string | null>(null);
  const [fileMissing, setFileMissing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [batch, setBatch] = useState<ImportView | null>(null);
  const [chosen, setChosen] = useState<Set<string>>(new Set());
  const [dates, setDates] = useState<Record<string, Partial<Record<DateField, string>>>>({});
  // Why the API refused an entry, by entry.
  const [refused, setRefused] = useState<Record<string, string>>({});
  const [done, setDone] = useState<string | null>(null);
  const [history, setHistory] = useState<ImportSummary[] | null>(null);
  const [historyError, setHistoryError] = useState<string | null>(null);

  const loadHistory = useCallback(async () => {
    try {
      setHistory((await apiJson<{ imports: ImportSummary[] }>('/api/v1/imports')).imports);
      setHistoryError(null);
    } catch (err) {
      setHistoryError(errorMessage(err));
    }
  }, []);
  useEffect(() => {
    void loadHistory();
  }, [loadHistory]);

  // The form or button that was used is gone after each step, so focus follows
  // the outcome: the message, or the review that opened.
  const doneRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);
  const reviewRef = useRef<HTMLElement>(null);
  const reviewId = batch?.status === 'ready_for_review' ? batch.id : null;
  useEffect(() => {
    if (reviewId) reviewRef.current?.focus();
  }, [reviewId]);

  /** What the last import put on the profile: only roles appear in the work history. */
  const added = batch?.status === 'applied' ? batch.items.filter((i) => i.createdRef) : [];

  const showBatch = (view: ImportView) => {
    setBatch(view);
    setChosen(new Set(view.items.filter((i) => i.review?.suggested === 'accept').map((i) => i.id)));
    setDates({});
    setRefused({});
    // The file box is empty when it comes back, so the file is not kept either.
    setFile(null);
  };

  const start = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setFileMissing(true);
      setError('Choose a file first.');
      document.getElementById('import-file')?.focus();
      return;
    }
    void run('read', async () => {
      setFileMissing(false);
      setError(null);
      setDone(null);
      try {
        const content = await file.text();
        const res = await apiJson<{ import: ImportView }>('/api/v1/imports', {
          method: 'POST',
          body: JSON.stringify({ source, content }),
        });
        showBatch(res.import);
        void loadHistory();
      } catch (err) {
        setError(errorMessage(err));
      }
    });
  };

  const review = (id: string) =>
    run(`review:${id}`, async () => {
      setError(null);
      setDone(null);
      try {
        showBatch((await apiJson<{ import: ImportView }>(`/api/v1/imports/${id}`)).import);
      } catch (err) {
        setError(errorMessage(err));
      }
    });

  const toggle = (id: string) =>
    setChosen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const confirm = () =>
    run('commit', async () => {
      if (!batch) return;
      setError(null);
      setDone(null);
      try {
        const accept = [...chosen].map((itemId) =>
          dates[itemId] ? { itemId, edit: dates[itemId] } : { itemId }
        );
        const res = await apiJson<{ import: ImportView; added: number }>(
          `/api/v1/imports/${batch.id}/commit`,
          { method: 'POST', body: JSON.stringify({ accept }) }
        );
        setBatch(res.import);
        setDone(`Added ${entries(res.added)} to your profile as unverified claims.`);
        void loadHistory();
      } catch (err) {
        setError(errorMessage(err));
        const conflict = err instanceof ApiError && err.status === 409;
        const problems = err instanceof ApiError ? refusedEntries(err.details) : {};
        setRefused(problems);
        // Refused for what is in it: what was ticked and typed stays, to be put right.
        if (Object.keys(problems).length > 0) return;
        try {
          const now = (await apiJson<{ import: ImportView }>(`/api/v1/imports/${batch.id}`)).import;
          if (now.status === 'applied') {
            // It was saved: either only the answer was lost, or another tab was first.
            setBatch(now);
            setError(null);
            setDone(
              `${conflict ? 'This import was already confirmed. It added' : 'Added'} ${entries(now.counts.added)} to your profile as unverified claims.`
            );
            void loadHistory();
          } else if (conflict) {
            // The profile has changed since the review: show the review as it is now.
            showBatch(now);
          }
        } catch {
          // Keep the current review on screen; the error above already explains.
        }
      }
    });

  const ask = (next: NonNullable<typeof asking>) => {
    setAskError(null);
    setAsking(next);
  };

  const cancel = () =>
    run('cancel', async () => {
      if (!batch) return;
      setError(null);
      setAskError(null);
      setDone(null);
      try {
        await apiJson(`/api/v1/imports/${batch.id}`, { method: 'DELETE' });
        setAsking(null);
        setBatch(null);
        setDone('Import cancelled. Nothing was added.');
        void loadHistory();
      } catch (err) {
        setAskError(errorMessage(err));
      }
    });

  const undo = (id: string) =>
    run(`undo:${id}`, async () => {
      setError(null);
      setAskError(null);
      setDone(null);
      try {
        const res = await apiJson<{ import: ImportView; removed: number }>(
          `/api/v1/imports/${id}/undo`,
          { method: 'POST' }
        );
        if (batch?.id === id) setBatch(res.import);
        setAsking(null);
        setDone(
          `Import undone. Removed ${res.removed} ${res.removed === 1 ? 'entry' : 'entries'}.`
        );
        void loadHistory();
      } catch (err) {
        setAskError(errorMessage(err));
      }
    });

  const ignored = batch ? Object.entries(batch.ignored) : [];
  const csvSource = source.startsWith('csv_');

  const reviewing = batch?.status === 'ready_for_review';

  return (
    <Page
      title="Import your history"
      lead="Bring roles, education, skills and certifications in from a file you made or exported yourself. You review every entry first, and each one is added as an unverified claim that you can then prove."
      back={{ to: '/evidence', label: 'Work history' }}
    >
      <div className="stack gap-below">
        {error && (
          <Notice tone="error" id="import-error" data-testid="import-error">
            {error}
          </Notice>
        )}
        {done && (
          <div ref={doneRef} tabIndex={-1}>
            <Notice tone="success" data-testid="import-done">
              {done}{' '}
              {added.some((i) => i.kind !== 'position') &&
                'You can attach education, skills and certifications when you apply for a job. '}
              {added.some((i) => i.kind === 'position') && (
                <Link to="/evidence">See your work history</Link>
              )}
            </Notice>
          </div>
        )}
      </div>

      {!batch || !reviewing ? (
        <form onSubmit={start} data-testid="import-form" className="formcol" noValidate>
          <Select
            id="import-source"
            label="What kind of file"
            options={SOURCES}
            value={source}
            onChange={(e) => setSource(e.target.value)}
            data-testid="import-source"
          />
          {csvSource && (
            <p className="gap-below">
              <a
                href={`/api/v1/imports/templates/${source}`}
                download
                data-testid="import-template"
              >
                Download the template
              </a>
              , fill in one row per entry, and save it as CSV.
            </p>
          )}
          <Input
            id="import-file"
            label="File"
            type="file"
            accept={csvSource ? '.csv,text/csv' : '.json,application/json'}
            hint="Up to 512 KB. The file itself is not stored; only the entries you confirm are kept."
            onChange={(e) => {
              setFile(e.target.files?.[0] ?? null);
              setFileMissing(false);
            }}
            {...(fileMissing ? { 'aria-invalid': true, 'aria-describedby': 'import-error' } : {})}
            data-testid="import-file"
          />
          <Button type="submit" variant="primary" loading={reading} data-testid="import-start">
            Read the file
          </Button>
        </form>
      ) : (
        <section
          ref={reviewRef}
          tabIndex={-1}
          data-testid="import-review"
          aria-label="Review the import"
        >
          <p className="prose gap-below">
            We found {batch.counts.total} {batch.counts.total === 1 ? 'entry' : 'entries'}. Entries
            already on your profile, and entries that need a fix, are left unticked. Nothing is
            added until you confirm.
          </p>
          {ignored.length > 0 && (
            <Notice tone="info" className="gap-below" data-testid="import-ignored">
              Not imported: {ignored.map(([k, n]) => `${k} (${n})`).join(', ')}. Contacts and
              references are never read, because they are other people&rsquo;s details.
            </Notice>
          )}
          {SECTIONS.map(({ kind, title }) => {
            const items = batch.items.filter((i) => i.kind === kind);
            if (items.length === 0) return null;
            return (
              <Section key={kind} title={title} split>
                <ul className="rows rows--bare">
                  {items.map((item) => {
                    const d = describe(item);
                    const duplicate = item.review?.duplicate;
                    const problem = item.review?.problem;
                    const toFix = datesToFix(problem);
                    const fixed =
                      toFix.length > 0 &&
                      toFix.every(({ field }) => isMonth(dates[item.id]?.[field]));
                    const blocked = duplicate || (problem && !fixed);
                    return (
                      <li key={item.id} className="row" data-testid="import-item">
                        <Check
                          id={`import-${item.id}`}
                          checked={chosen.has(item.id)}
                          disabled={Boolean(blocked)}
                          onChange={() => toggle(item.id)}
                          data-testid="import-item-check"
                          label={d.main}
                          hint={d.detail || undefined}
                        />
                        {duplicate && (
                          <p className="row__meta" data-testid="import-item-duplicate">
                            Already on your profile.
                          </p>
                        )}
                        {problem && !duplicate && (
                          <p className="field__error" data-testid="import-item-problem">
                            {problem}
                          </p>
                        )}
                        {refused[item.id] && !duplicate && (
                          <p className="field__error" data-testid="import-item-refused">
                            {refused[item.id]}
                          </p>
                        )}
                        {toFix.length > 0 && !duplicate && (
                          <div className="formcol">
                            {toFix.map(({ field, name }) => (
                              <Input
                                key={field}
                                id={`import-${field}-${item.id}`}
                                label={`${name} month`}
                                type="month"
                                value={dates[item.id]?.[field] ?? ''}
                                onChange={(e) => {
                                  const mine = { ...dates[item.id], [field]: e.target.value };
                                  setDates((prev) => ({ ...prev, [item.id]: mine }));
                                  setRefused(({ [item.id]: _answered, ...rest }) => rest);
                                  const ready = toFix.every((d) => isMonth(mine[d.field]));
                                  setChosen((prev) => {
                                    const next = new Set(prev);
                                    if (ready) next.add(item.id);
                                    else next.delete(item.id);
                                    return next;
                                  });
                                }}
                              />
                            ))}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </Section>
            );
          })}
          <div className="cluster actionbar">
            <Button
              variant="primary"
              onClick={() => void confirm()}
              loading={committing}
              disabled={chosen.size === 0}
              data-testid="import-confirm"
            >
              Add {chosen.size} selected
            </Button>
            <Button
              onClick={() => ask({ kind: 'cancel' })}
              disabled={committing}
              data-testid="import-cancel"
            >
              Cancel import
            </Button>
          </div>
        </section>
      )}

      <Section title="Your imports" className="gap-section">
        {historyError ? (
          <LoadError message={historyError} onRetry={loadHistory} />
        ) : history === null ? (
          <Loading label="Loading your imports…" rows={1} />
        ) : history.length === 0 ? (
          <p>No imports yet.</p>
        ) : (
          <ul className="rows" data-testid="import-history">
            {history.map((h) => {
              const canUndo =
                h.status === 'applied' &&
                h.undoUntil !== null &&
                Date.parse(h.undoUntil) > Date.now();
              return (
                <li key={h.id} className="row spread" data-testid="import-history-row">
                  <span>
                    {SOURCE_LABEL[h.source] ?? h.source}, {formatDate(h.createdAt)}:{' '}
                    {h.status === 'applied'
                      ? `${h.added} added`
                      : h.status === 'undone'
                        ? 'undone'
                        : 'waiting for review'}
                  </span>
                  {h.status === 'ready_for_review' && batch?.id !== h.id && (
                    <Button
                      size="sm"
                      loading={isPending(`review:${h.id}`)}
                      onClick={() => void review(h.id)}
                      data-testid="import-resume-review"
                    >
                      Review
                    </Button>
                  )}
                  {canUndo && (
                    <Button
                      size="sm"
                      loading={isPending(`undo:${h.id}`)}
                      onClick={() => ask({ kind: 'undo', id: h.id })}
                      data-testid="import-undo"
                    >
                      Undo, until {formatDate(h.undoUntil)}
                    </Button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </Section>

      <ConfirmDialog
        isOpen={asking !== null}
        title={asking?.kind === 'undo' ? 'Undo this import?' : 'Cancel this import?'}
        confirmLabel={asking?.kind === 'undo' ? 'Undo import' : 'Discard import'}
        cancelLabel="Keep it"
        danger
        busy={asking?.kind === 'undo' ? isPending(`undo:${asking.id}`) : cancelling}
        error={askError}
        onConfirm={() => void (asking?.kind === 'undo' ? undo(asking.id) : cancel())}
        onClose={() => setAsking(null)}
      >
        <p>
          {asking?.kind === 'undo'
            ? 'Entries this import added are removed from your profile. Ones you have since used elsewhere are kept.'
            : 'The entries you ticked and the start months you typed are discarded. Nothing is added to your profile.'}
        </p>
      </ConfirmDialog>
    </Page>
  );
};
