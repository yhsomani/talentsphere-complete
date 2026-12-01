import { describe, it, expect } from 'vitest';
import {
  createDefaultNotificationPreferences,
  shouldDeliverNotification,
  createNotificationEntity,
  markNotificationsAsRead,
  resolveMarkReadTargets,
  Notification,
  NotificationPreferences,
} from '../../packages/domain/src/index.js';

describe('Notification Center Domain Model (F-14, BR-120)', () => {
  const userId = '00000000-0000-0000-0000-000000000001';

  it('generates sensible default preferences', () => {
    const prefs = createDefaultNotificationPreferences(userId);
    expect(prefs.userId).toBe(userId);
    expect(prefs.allowMessages).toBe(true);
    expect(prefs.allowMentions).toBe(true);
    expect(prefs.allowApplications).toBe(true);
    expect(prefs.allowCourseUpdates).toBe(true);
    expect(prefs.emailDigestFrequency).toBe('daily');
  });

  it('respects notification preferences and mention gating (BR-120)', () => {
    const prefs: NotificationPreferences = {
      id: 'prefs-1',
      userId,
      allowMessages: true,
      allowMentions: false, // BR-120 disabled mentions
      allowApplications: false,
      allowCourseUpdates: true,
      emailDigestFrequency: 'daily',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Mentions blocked per BR-120
    expect(shouldDeliverNotification(prefs, 'mention')).toBe(false);

    // Messages allowed
    expect(shouldDeliverNotification(prefs, 'message')).toBe(true);

    // Applications blocked
    expect(shouldDeliverNotification(prefs, 'application_status')).toBe(false);

    // Course updates allowed
    expect(shouldDeliverNotification(prefs, 'course_completion')).toBe(true);

    // System notifications always delivered
    expect(shouldDeliverNotification(prefs, 'system')).toBe(true);
  });

  it('validates notification entity creation constraints', () => {
    // Missing recipient
    expect(() =>
      createNotificationEntity({
        recipientId: '',
        type: 'system',
        title: 'System Alert',
        body: 'Maintenance at midnight',
      })
    ).toThrowError(/Recipient ID is required/);

    // Empty title
    expect(() =>
      createNotificationEntity({
        recipientId: userId,
        type: 'system',
        title: '   ',
        body: 'Maintenance at midnight',
      })
    ).toThrowError(/title is required/);

    // Empty body
    expect(() =>
      createNotificationEntity({
        recipientId: userId,
        type: 'system',
        title: 'System Alert',
        body: '',
      })
    ).toThrowError(/body is required/);

    // Valid notification
    const notif = createNotificationEntity({
      recipientId: userId,
      type: 'challenge_passed',
      title: 'Challenge Passed!',
      body: 'You scored 100% on Reverse Words.',
      referenceType: 'challenge',
      referenceId: 'ch-1',
    });
    expect(notif.id).toBeDefined();
    expect(notif.isRead).toBe(false);
    expect(notif.readAt).toBeNull();
    expect(notif.title).toBe('Challenge Passed!');
  });

  it('marks notifications read individually and in bulk', () => {
    const n1 = createNotificationEntity({
      recipientId: userId,
      type: 'message',
      title: 'New message',
      body: 'Hello',
    });
    const n2 = createNotificationEntity({
      recipientId: userId,
      type: 'system',
      title: 'Welcome',
      body: 'Welcome to TalentSphere',
    });

    const list: Notification[] = [n1, n2];

    // Mark single notification read
    const count1 = markNotificationsAsRead(list, [n1.id]);
    expect(count1).toBe(1);
    expect(n1.isRead).toBe(true);
    expect(n1.readAt).toBeDefined();
    expect(n2.isRead).toBe(false);

    // Mark all read
    const count2 = markNotificationsAsRead(list);
    expect(count2).toBe(1); // Only n2 was unread
    expect(n2.isRead).toBe(true);
  });
});

describe('candidateApplicationUpdate', () => {
  it('describes each hiring-team move in plain words', async () => {
    const { candidateApplicationUpdate } =
      await import('../../packages/domain/src/notifications.js');
    expect(candidateApplicationUpdate('shortlisted', 'Platform Engineer', 'Acme')).toEqual({
      title: 'Platform Engineer: shortlisted',
      body: 'You were shortlisted for Platform Engineer at Acme.',
    });
    expect(candidateApplicationUpdate('offered', 'Platform Engineer', 'Acme')?.body).toBe(
      'You have an offer for Platform Engineer at Acme.'
    );
  });

  it('says nothing for moves the candidate made or that need no message', async () => {
    const { candidateApplicationUpdate } =
      await import('../../packages/domain/src/notifications.js');
    expect(candidateApplicationUpdate('withdrawn', 'X', 'Y')).toBeNull();
    expect(candidateApplicationUpdate('submitted', 'X', 'Y')).toBeNull();
  });
});

describe('resolveMarkReadTargets (C-13)', () => {
  const id = '00000000-0000-0000-0000-0000000000aa';
  it('returns undefined (every notification) only for an explicit all: true', () => {
    expect(resolveMarkReadTargets({ all: true })).toBeUndefined();
  });
  it('returns the named ids', () => {
    expect(resolveMarkReadTargets({ notificationIds: [id] })).toEqual([id]);
    expect(resolveMarkReadTargets({ all: false, notificationIds: [id] })).toEqual([id]);
  });
  it('refuses a request that names nothing or both', () => {
    for (const input of [
      {},
      { all: false },
      { notificationIds: [] },
      { all: true, notificationIds: [id] },
    ]) {
      expect(() => resolveMarkReadTargets(input)).toThrow(/either "all": true/);
    }
  });
});

describe('hiringTeamApplicationUpdate (GAP-050)', () => {
  it('names an accepted or declined offer, and a plain withdrawal', async () => {
    const { hiringTeamApplicationUpdate } =
      await import('../../packages/domain/src/notifications.js');
    expect(hiringTeamApplicationUpdate('offered', 'hired', 'SRE')?.title).toBe(
      'Offer accepted: SRE'
    );
    expect(hiringTeamApplicationUpdate('offered', 'withdrawn', 'SRE')?.title).toBe(
      'Offer declined: SRE'
    );
    expect(hiringTeamApplicationUpdate('interviewing', 'withdrawn', 'SRE')?.title).toBe(
      'Application withdrawn: SRE'
    );
  });

  it('says nothing for moves only the hiring team makes', async () => {
    const { hiringTeamApplicationUpdate } =
      await import('../../packages/domain/src/notifications.js');
    expect(hiringTeamApplicationUpdate('interviewing', 'offered', 'SRE')).toBeNull();
    expect(hiringTeamApplicationUpdate('submitted', 'rejected', 'SRE')).toBeNull();
  });
});

describe('accountSecurityAudit (GAP-005)', () => {
  it('records the event and the account only', async () => {
    const { accountSecurityAudit } = await import('../../packages/domain/src/admin.js');
    const row = accountSecurityAudit('auth.password_reset', 'user-1', '2026-12-01T00:00:00.000Z');
    expect(row).toMatchObject({
      eventName: 'auth.password_reset',
      actorId: 'user-1',
      targetId: 'user-1',
      targetType: 'user',
      metadata: {},
      createdAt: '2026-12-01T00:00:00.000Z',
    });
  });
});

describe('applicationMoveAudit (CA-15)', () => {
  it('records who moved which application from what to what, and no free text', async () => {
    const { applicationMoveAudit } = await import('../../packages/domain/src/admin.js');
    const row = applicationMoveAudit(
      'recruiter-1',
      'application-1',
      'interviewing',
      'rejected',
      '2026-12-01T00:00:00.000Z'
    );
    expect(row).toMatchObject({
      eventName: 'application.status_changed',
      actorId: 'recruiter-1',
      targetId: 'application-1',
      targetType: 'application',
      metadata: { fromStatus: 'interviewing', toStatus: 'rejected' },
      createdAt: '2026-12-01T00:00:00.000Z',
    });
    expect(Object.keys(row.metadata).sort()).toEqual(['fromStatus', 'toStatus']);
  });
});
