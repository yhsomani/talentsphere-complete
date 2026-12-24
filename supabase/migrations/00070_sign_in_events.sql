-- ============================================================================
-- Migration: 00070_sign_in_events.sql
-- Description: Owner-approved 2026-12-24 (ADR-056): a history of sign-in
--              attempts, so that an account takeover can be looked into after a
--              restart (GAP-005). New table only; no existing data changes.
--
-- email_hash and address_hash are keyed hashes (HMAC-SHA256 with a key derived
-- from TOKEN_SECRET), never the address itself. user_id is empty when no account
-- has the email. The API deletes entries after 90 days (BR-277) and an erased
-- account's entries with the account.
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.sign_in_events (
  id UUID PRIMARY KEY,
  occurred_at TIMESTAMPTZ NOT NULL,
  outcome TEXT NOT NULL CHECK (outcome IN ('succeeded', 'failed')),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  email_hash TEXT NOT NULL CHECK (char_length(email_hash) = 64),
  address_hash TEXT NOT NULL CHECK (char_length(address_hash) = 64),
  request_id TEXT
);

CREATE INDEX IF NOT EXISTS idx_sign_in_events_occurred_at
  ON public.sign_in_events (occurred_at);
CREATE INDEX IF NOT EXISTS idx_sign_in_events_user
  ON public.sign_in_events (user_id, occurred_at DESC) WHERE user_id IS NOT NULL;

ALTER TABLE public.sign_in_events ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.sign_in_events FROM PUBLIC, anon, authenticated;
