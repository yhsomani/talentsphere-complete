/**
 * Access and redaction predicates named directly (GAP-081). Each was covered
 * only through route tests; a regression here now fails one obvious test.
 */
import { describe, expect, it } from 'vitest';
import {
  canAccessFile,
  canSeeEvidenceInternals,
  canTransitionJob,
  createSessionToken,
  sessionEndedByCutoff,
  verifySessionToken,
  withoutSecrets,
} from '../../packages/domain/src/index.js';

describe('canAccessFile', () => {
  it('lets only the owner reach a file', () => {
    expect(canAccessFile({ ownerId: 'u1' }, 'u1')).toBe(true);
    expect(canAccessFile({ ownerId: 'u1' }, 'u2')).toBe(false);
    expect(canAccessFile({ ownerId: 'u1' }, '')).toBe(false);
  });
});

describe('canSeeEvidenceInternals', () => {
  it('shows internals to the subject and to evidence staff and moderators only', () => {
    expect(canSeeEvidenceInternals('u1', ['candidate'], 'u1')).toBe(true);
    expect(canSeeEvidenceInternals('u2', ['platform_admin'], 'u1')).toBe(true);
    expect(canSeeEvidenceInternals('u2', ['verification_staff'], 'u1')).toBe(true);
    expect(canSeeEvidenceInternals('u2', ['moderator'], 'u1')).toBe(true);
    expect(canSeeEvidenceInternals('u2', ['recruiter', 'hiring_manager'], 'u1')).toBe(false);
    expect(canSeeEvidenceInternals(undefined, [], 'u1')).toBe(false);
    expect(canSeeEvidenceInternals(undefined, ['candidate'], undefined)).toBe(false);
  });
});

describe('withoutSecrets', () => {
  it('strips one-time tokens and codes and keeps the rest, without mutating the input', () => {
    const payload = { token: 't', code: '123456', to: 'a@example.com', historyId: 'h1' };
    expect(withoutSecrets(payload)).toEqual({ to: 'a@example.com', historyId: 'h1' });
    expect(payload.token).toBe('t');
  });
});

describe('canTransitionJob', () => {
  it('allows only the listed job status changes', () => {
    expect(canTransitionJob('draft', 'published')).toBe(true);
    expect(canTransitionJob('published', 'paused')).toBe(true);
    expect(canTransitionJob('closed', 'published')).toBe(false);
    expect(canTransitionJob('archived', 'draft')).toBe(false);
    expect(canTransitionJob('published', 'draft')).toBe(false);
  });
});

describe('sessionEndedByCutoff', () => {
  it('ends only sessions issued before the cut-off, compared in whole seconds', () => {
    const cutoff = '2026-12-24T10:00:05.000Z';
    const second = Date.parse(cutoff) / 1000;
    expect(sessionEndedByCutoff(second - 1, cutoff)).toBe(true);
    expect(sessionEndedByCutoff(second, cutoff)).toBe(false);
    expect(sessionEndedByCutoff(0, undefined)).toBe(false);
  });
});

describe('verifySessionToken', () => {
  it('accepts a fresh token and refuses a tampered, malformed or expired one', () => {
    const token = createSessionToken('u1', 'u1@example.com', ['candidate']);
    expect(verifySessionToken(token)?.userId).toBe('u1');

    const [payload, signature] = token.split('.');
    const forged = Buffer.from(
      JSON.stringify({
        ...JSON.parse(Buffer.from(payload!, 'base64url').toString()),
        roles: ['platform_admin'],
      })
    ).toString('base64url');
    expect(verifySessionToken(`${forged}.${signature}`)).toBeNull();
    expect(verifySessionToken('not-a-token')).toBeNull();
    expect(verifySessionToken(`${payload}.`)).toBeNull();

    const expired = createSessionToken('u1', 'u1@example.com', ['candidate'], -10);
    expect(verifySessionToken(expired)).toBeNull();
  });
});
