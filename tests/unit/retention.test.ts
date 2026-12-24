import { describe, expect, it } from 'vitest';
import {
  createAdminAuditLog,
  createImportBatch,
  daysBefore,
  importMarker,
  isCaseTextExpired,
  isFinishedImportExpired,
  isImportMarker,
  monthsBefore,
  yearsBefore,
  type ImportBatch,
  type ModerationAppeal,
  type ModerationReport,
} from '../../packages/domain/src/index.js';
import { MemoryAdminAuditStore } from '../../apps/api/src/storage/admin-audit-store.js';

// Retention times (ADR-056, BR-277 to BR-281).
describe('retention times', () => {
  it('counts days and calendar years back', () => {
    expect(daysBefore('2026-12-24T10:00:00.000Z', 90)).toBe('2026-09-25T10:00:00.000Z');
    expect(yearsBefore('2026-12-24T10:00:00.000Z', 2)).toBe('2024-12-24T10:00:00.000Z');
    expect(monthsBefore('2026-12-24T10:00:00.000Z', 13)).toBe('2025-11-24T10:00:00.000Z');
    // November has no 31st.
    expect(monthsBefore('2026-12-31T10:00:00.000Z', 13)).toBe('2025-11-30T10:00:00.000Z');
  });

  it('counts the year of a case from whatever ended last (BR-280)', () => {
    const report = {
      id: 'r1',
      status: 'resolved',
      resolvedAt: '2026-01-01T00:00:00.000Z',
      appealEligibleUntil: '2026-01-15T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    } as ModerationReport;
    const appeal = (over: Partial<ModerationAppeal>) =>
      ({
        reportId: 'r1',
        status: 'denied',
        reviewedAt: '2026-02-01T00:00:00.000Z',
        ...over,
      }) as ModerationAppeal;
    expect(isCaseTextExpired(report, [], '2027-01-14T00:00:00.000Z')).toBe(false);
    expect(isCaseTextExpired(report, [], '2027-01-16T00:00:00.000Z')).toBe(true);
    expect(isCaseTextExpired(report, [appeal({})], '2027-01-16T00:00:00.000Z')).toBe(false);
    expect(isCaseTextExpired(report, [appeal({})], '2027-02-02T00:00:00.000Z')).toBe(true);
    expect(
      isCaseTextExpired(report, [appeal({ status: 'pending' })], '2030-01-01T00:00:00.000Z')
    ).toBe(false);
    expect(
      isCaseTextExpired({ ...report, status: 'pending' }, [], '2030-01-01T00:00:00.000Z')
    ).toBe(false);
  });

  it('leaves of an expired import only which roles it added (BR-279)', () => {
    const batch: ImportBatch = {
      ...createImportBatch({
        ownerId: 'u1',
        source: 'csv_positions',
        parsed: { items: [], ignored: { volunteer: 1 } } as never,
      }),
      status: 'applied',
      appliedAt: '2026-01-01T00:00:00.000Z',
      items: [
        { id: 'a', kind: 'position', payload: { company: 'Kept Ltd' } },
        { id: 'b', kind: 'position', payload: { company: 'Removed Ltd' } },
        { id: 'c', kind: 'skill', payload: { name: 'Skipped' } },
      ].map((item, i) => ({
        ...item,
        ...(i < 2 && { createdRef: { type: 'workHistory', id: `h-${item.id}` } }),
      })) as never,
    };
    expect(isFinishedImportExpired(batch, '2026-01-31T00:00:00.000Z')).toBe(false);
    expect(isFinishedImportExpired(batch, '2026-01-31T00:00:00.001Z')).toBe(true);
    const marker = importMarker(batch, (id) => id === 'h-a')!;
    expect(JSON.stringify(marker)).not.toMatch(/Ltd|Skipped|volunteer/);
    expect(marker.items.map((i) => i.createdRef?.id)).toEqual(['h-a']);
    expect([isImportMarker(batch), isImportMarker(marker)]).toEqual([false, true]);
    expect(importMarker(batch, () => false)).toBeUndefined();
    expect(importMarker({ ...batch, status: 'undone' }, () => true)).toBeUndefined();
  });

  it('keeps the last status an administrator set directly (GAP-296)', async () => {
    const store = new MemoryAdminAuditStore();
    const add = (nowIso: string, targetId: string, metadata: Record<string, unknown>) =>
      store.append(
        createAdminAuditLog({
          eventName: 'USER_STATUS_UPDATED',
          actorId: 'admin',
          targetId,
          targetType: 'user',
          metadata,
          nowIso,
        })
      );
    await add('2020-01-01T00:00:00.000Z', 'a', { newStatus: 'suspended' });
    await add('2020-02-01T00:00:00.000Z', 'a', { newStatus: 'active' });
    await add('2020-03-01T00:00:00.000Z', 'a', { newStatus: 'suspended', reportId: 'r' });
    await add('2026-01-01T00:00:00.000Z', 'b', { newStatus: 'active' });
    expect(await store.purgeBefore('2025-01-01T00:00:00.000Z')).toBe(2);
    expect((await store.list({ limit: 10 })).map((l) => l.createdAt)).toEqual([
      '2026-01-01T00:00:00.000Z',
      '2020-02-01T00:00:00.000Z',
    ]);
  });
});
