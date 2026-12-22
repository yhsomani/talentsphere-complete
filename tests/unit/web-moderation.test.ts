import { describe, expect, it } from 'vitest';
import { destinationsFor } from '../../apps/web/src/components/navigation.js';
import {
  decisionsFor,
  outcomeLabel,
  queueOrder,
  reportDetails,
  type ModerationReport,
} from '../../apps/web/src/lib/moderation.js';

const report = (over: Partial<ModerationReport>): ModerationReport => ({
  id: 'r',
  targetType: 'job',
  targetId: 'j',
  reason: 'spam',
  status: 'pending',
  severity: 'low',
  actionTaken: 'none',
  createdAt: '2026-12-01T00:00:00.000Z',
  ...over,
});

describe('Decisions a moderator is offered (F-24)', () => {
  const values = (...args: Parameters<typeof decisionsFor>) =>
    decisionsFor(...args).map((d) => d.value);

  it('offers only what the server carries out for that target', () => {
    expect(values('job', true)).toEqual(['dismissed', 'warning', 'content_removed']);
    for (const target of ['message', 'evidence', 'review', 'portfolio_project'] as const) {
      expect(values(target, true)).toEqual(['dismissed', 'warning']);
    }
  });

  it('offers a ban to a platform admin and not to a moderator (BR-068)', () => {
    expect(values('user', true)).toContain('user_banned');
    expect(values('user', false)).not.toContain('user_banned');
    expect(values('user', false)).toContain('user_suspended');
  });
});

describe('Report details', () => {
  const copied = { from: 'Rita', text: 'Send money first.' };

  it('sends nothing when nothing was written', () => {
    expect(reportDetails('   ')).toBeUndefined();
    expect(reportDetails(' Fake company ')).toBe('Fake company');
  });

  it('says that a copied message comes from the person reporting it', () => {
    expect(reportDetails('', copied)).toBe(
      'Message from Rita, copied by the person reporting it:\nSend money first.'
    );
    expect(reportDetails('Look', copied)).toMatch(/^Look\n\nMessage from Rita/);
  });

  it('cuts a long message to the API limit and keeps the note whole', () => {
    const note = 'n'.repeat(600);
    const details = reportDetails(note, { from: 'Rita', text: 'x'.repeat(5000) })!;
    expect(details.length).toBe(2000);
    expect(details.startsWith(note)).toBe(true);
    expect(details.endsWith('…')).toBe(true);
  });
});

describe('Moderation queue', () => {
  it('puts open and serious reports first, then the longest wait', () => {
    const ids = queueOrder([
      report({ id: 'decided', status: 'resolved', severity: 'critical' }),
      report({ id: 'low' }),
      report({ id: 'high-new', severity: 'high', createdAt: '2026-12-03T00:00:00.000Z' }),
      report({ id: 'high-old', severity: 'high', status: 'under_review' }),
    ]).map((r) => r.id);
    expect(ids).toEqual(['high-old', 'high-new', 'low', 'decided']);
  });

  it('names the outcome in plain words', () => {
    expect(outcomeLabel(report({}))).toBe('Waiting for review');
    expect(outcomeLabel(report({ status: 'dismissed', actionTaken: 'dismissed' }))).toBe(
      'No action taken'
    );
    expect(outcomeLabel(report({ status: 'resolved', actionTaken: 'content_removed' }))).toBe(
      'Job closed'
    );
  });
});

describe('Who sees the moderation pages in the menus', () => {
  const paths = (roles: string[], restricted = false) => {
    const { main, more, account } = destinationsFor({ signedIn: true, restricted, roles });
    return [...main, ...more, ...account].map((item) => item.path);
  };

  it('shows the queue to moderators and platform admins only', () => {
    expect(paths(['candidate'])).not.toContain('/moderation');
    expect(paths(['recruiter'])).not.toContain('/moderation');
    expect(paths(['moderator'])).toContain('/moderation');
    expect(paths(['moderator'])).not.toContain('/admin');
    expect(paths(['platform_admin'])).toContain('/moderation');
  });

  it('lets a restricted account reach the decision it may appeal', () => {
    expect(paths(['candidate'], true)).toEqual(['/dashboard', '/profile', '/reports']);
    expect(paths(['platform_admin'], true)).not.toContain('/moderation');
  });
});
