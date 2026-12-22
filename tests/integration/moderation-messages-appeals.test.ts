import type { FastifyInstance } from 'fastify';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildApp } from '../../apps/api/src/server.js';
import { createSessionToken } from '../../packages/domain/src/index.js';

/**
 * What a moderator sees of a reported message and can do about its sender
 * (GAP-295), and what an accepted appeal gives back (GAP-296).
 */
describe('Message reports and appeal reversal (F-24)', () => {
  let app: FastifyInstance;
  type Json = Record<string, any>;
  interface Person {
    token: string;
    userId: string;
    profileId: string;
  }
  const staff = (role: 'moderator' | 'platform_admin') =>
    createSessionToken(crypto.randomUUID(), `${role}@talentsphere.internal`, [role]);
  const moderator = staff('moderator');
  const admin = staff('platform_admin');
  const secondAdmin = staff('platform_admin');
  // Whoever decided a report may not review the appeal against it (Q1-04).
  const appealReviewer = staff('platform_admin');

  const call = async (
    method: 'GET' | 'POST' | 'PATCH',
    url: string,
    token: string,
    body?: Json
  ) => {
    const res = await app.inject({
      method,
      url: `/api/v1${url}`,
      headers: { authorization: `Bearer ${token}` },
      ...(body ? { payload: body } : {}),
    });
    return { status: res.statusCode, data: res.json() as Json, text: res.body };
  };
  let n = 0;
  const register = async (role = 'candidate'): Promise<Person> => {
    n += 1;
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      // Sign-ups are limited per address; these are different people.
      remoteAddress: `10.0.0.${n}`,
      payload: {
        email: `gap295.${n}@example.com`,
        password: 'Password123!Secure',
        fullName: `Person ${n}`,
        role,
      },
    });
    const body = res.json();
    return { token: body.token, userId: body.user.id, profileId: body.profile.id };
  };
  const statusOf = async (p: Person) =>
    (await call('GET', '/auth/session', p.token)).data.user.status as string;
  const report = async (by: Person, targetType: string, targetId: string) => {
    const res = await call('POST', '/moderation/reports', by.token, {
      targetType,
      targetId,
      reason: 'harassment',
    });
    expect(res.status).toBe(201);
    return res.data.report.id as string;
  };
  const resolve = (id: string, action: string, token = moderator) =>
    call('POST', `/moderation/reports/${id}/resolve`, token, {
      action,
      resolutionNotes: 'Decided in a test.',
    });
  const acceptAppeal = async (id: string, by: Person) => {
    const appeal = await call('POST', `/moderation/reports/${id}/appeal`, by.token, {
      reason: 'This decision is wrong, please look again.',
    });
    expect(appeal.status).toBe(201);
    const res = await call(
      'POST',
      `/moderation/appeals/${appeal.data.appeal.id}/review`,
      appealReviewer,
      { decision: 'upheld', decisionNotes: 'Agreed.' }
    );
    expect(res.status).toBe(200);
  };

  /** Two connected people: `sender` wrote the abusive message, `receiver` answered. */
  const conversation = async () => {
    const sender = await register();
    const receiver = await register();
    const asked = await call('POST', '/connections/request', sender.token, {
      recipientId: receiver.profileId,
    });
    expect(asked.status).toBe(201);
    const accepted = await call(
      'POST',
      `/connections/${asked.data.connection.id}/respond`,
      receiver.token,
      { action: 'accept' }
    );
    expect(accepted.status).toBe(200);
    const started = await call('POST', '/threads', sender.token, {
      recipientId: receiver.profileId,
      initialMessage: 'You are worthless.',
    });
    expect(started.status).toBe(201);
    const threadId = started.data.thread.id as string;
    await call('POST', `/threads/${threadId}/messages`, receiver.token, {
      content: 'Please stop writing to me.',
    });
    const thread = await call('GET', `/threads/${threadId}`, receiver.token);
    return { sender, receiver, messageId: thread.data.messages[0].id as string };
  };

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      PORT: '0',
      DATABASE_URL: 'postgresql://postgres:postgres@localhost:5432/talentsphere_test',
    });
    await app.ready();
  });
  afterAll(async () => {
    await app.close();
  });

  describe('a reported message (GAP-295)', () => {
    it('is shown to a moderator, without the rest of the conversation, and to nobody else', async () => {
      const { sender, receiver, messageId } = await conversation();
      const id = await report(receiver, 'message', messageId);

      const seen = await call('GET', `/moderation/reports/${id}`, moderator);
      expect(seen.data.report.reportedMessage).toMatchObject({
        content: 'You are worthless.',
        senderUserId: sender.userId,
      });
      const queue = await call('GET', '/moderation/reports?targetType=message', moderator);
      const row = queue.data.reports.find((r: Json) => r.id === id);
      expect(row.reportedMessage.content).toBe('You are worthless.');
      expect(queue.text).not.toContain('Please stop writing to me.');

      const own = await call('GET', `/moderation/reports/${id}`, receiver.token);
      expect(own.data.report.reportedMessage).toBeUndefined();
      expect((await call('GET', `/moderation/reports/${id}`, sender.token)).status).toBe(403);
    });

    it('stays private when the person reporting it did not receive it', async () => {
      const { sender, messageId } = await conversation();
      const outsider = await register();
      for (const reporter of [outsider, sender]) {
        const id = await report(reporter, 'message', messageId);
        const seen = await call('GET', `/moderation/reports/${id}`, moderator);
        expect(seen.data.report.reportedMessage).toBeUndefined();
        expect(seen.text).not.toContain('You are worthless.');
        expect((await resolve(id, 'user_suspended')).status).toBe(422);
      }
      expect(await statusOf(sender)).toBe('active');
    });

    it('suspends its sender, who is told and can appeal; the receiver is untouched', async () => {
      const { sender, receiver, messageId } = await conversation();
      const id = await report(receiver, 'message', messageId);
      expect((await resolve(id, 'user_banned', admin)).status).toBe(422);
      expect((await resolve(id, 'user_suspended')).status).toBe(200);
      expect(await statusOf(sender)).toBe('suspended');
      expect(await statusOf(receiver)).toBe('active');

      const mine = await call('GET', '/moderation/reports/my', sender.token);
      expect(mine.data.aboutMe.map((r: Json) => r.id)).toEqual([id]);
      expect(mine.text).not.toContain(receiver.userId);
      await acceptAppeal(id, sender);
      expect(await statusOf(sender)).toBe('active');
    });

    it('stays reversible after the person who reported it erases their account', async () => {
      const { sender, receiver, messageId } = await conversation();
      const id = await report(receiver, 'message', messageId);
      expect((await resolve(id, 'user_suspended')).status).toBe(200);
      const erased = await call('POST', '/settings/erasure/execute', receiver.token, {
        currentPassword: 'Password123!Secure',
      });
      expect(erased.status).toBe(200);
      await acceptAppeal(id, sender);
      expect(await statusOf(sender)).toBe('active');
    });

    it('is not decided by its sender, nor used by a moderator against an admin (SEC-06)', async () => {
      const { sender, receiver, messageId } = await conversation();
      const id = await report(receiver, 'message', messageId);
      const role = (roles: string[]) =>
        call('PATCH', `/admin/users/${sender.userId}/roles`, admin, { roles });

      expect((await role(['moderator'])).status).toBe(200);
      expect((await resolve(id, 'dismissed', sender.token)).status).toBe(403);
      expect((await role(['platform_admin'])).status).toBe(200);
      expect((await resolve(id, 'user_suspended')).status).toBe(403);
      expect(await statusOf(sender)).toBe('active');
      expect((await resolve(id, 'user_suspended', admin)).status).toBe(200);
      expect(await statusOf(sender)).toBe('suspended');
    });
  });

  describe('an accepted appeal (GAP-296)', () => {
    const ban = async (target: Person) => {
      const id = await report(await register(), 'user', target.userId);
      expect((await resolve(id, 'user_banned', admin)).status).toBe(202);
      expect((await resolve(id, 'user_banned', secondAdmin)).status).toBe(200);
      return id;
    };
    const decide = async (target: Person, action: string) => {
      const id = await report(await register(), 'user', target.userId);
      expect((await resolve(id, action)).status).toBe(200);
      return id;
    };

    it('against a warning does not lift a ban', async () => {
      const target = await register();
      const warning = await decide(target, 'warning');
      await ban(target);
      await acceptAppeal(warning, target);
      expect(await statusOf(target)).toBe('deactivated');
    });

    it('against a suspension leaves another ban, and against the ban leaves the suspension', async () => {
      const first = await register();
      const suspended = await decide(first, 'user_suspended');
      await ban(first);
      await acceptAppeal(suspended, first);
      expect(await statusOf(first)).toBe('deactivated');

      const second = await register();
      const banned = await ban(second);
      await decide(second, 'user_suspended');
      expect(await statusOf(second), 'a suspension does not soften a ban').toBe('deactivated');
      await acceptAppeal(banned, second);
      expect(await statusOf(second)).toBe('suspended');
    });

    it('leaves what an administrator set directly', async () => {
      const target = await register();
      const id = await decide(target, 'user_suspended');
      const set = (status: string) =>
        call('PATCH', `/admin/users/${target.userId}/status`, admin, {
          status,
          reason: 'Set by hand in a test',
        });
      expect((await set('deactivated')).status).toBe(200);
      await acceptAppeal(id, target);
      expect(await statusOf(target)).toBe('deactivated');
    });

    it('gives the account back when nothing else stands', async () => {
      const target = await register();
      await acceptAppeal(await decide(target, 'user_suspended'), target);
      expect(await statusOf(target)).toBe('active');
    });
  });
});
