import { describe, expect, it } from 'vitest';
import { destinationsFor } from '../../apps/web/src/components/navigation.js';
import {
  decisionsFor,
  outcomeLabel,
  queueOrder,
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
  const values = (over: Partial<ModerationReport>, admin: boolean) =>
    decisionsFor(report(over), admin).map((d) => d.value);
  const reportedMessage = {
    content: 'Send money first.',
    sentAt: '2026-12-01T00:00:00.000Z',
    senderName: 'Rita',
    senderUserId: 'u1',
  };

  it('offers only what the server carries out for that target', () => {
    expect(values({ targetType: 'job' }, true)).toEqual([
      'dismissed',
      'warning',
      'content_removed',
    ]);
    for (const targetType of ['evidence', 'review', 'portfolio_project'] as const) {
      expect(values({ targetType }, true)).toEqual(['dismissed', 'warning']);
    }
  });

  it('offers to suspend the sender only when the server showed the message (GAP-295)', () => {
    expect(values({ targetType: 'message' }, true)).toEqual(['dismissed', 'warning']);
    expect(values({ targetType: 'message', reportedMessage }, true)).toEqual([
      'dismissed',
      'warning',
      'user_suspended',
    ]);
  });

  it('offers a ban to a platform admin and not to a moderator (BR-068)', () => {
    expect(values({ targetType: 'user' }, true)).toContain('user_banned');
    expect(values({ targetType: 'user' }, false)).not.toContain('user_banned');
    expect(values({ targetType: 'user' }, false)).toContain('user_suspended');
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
