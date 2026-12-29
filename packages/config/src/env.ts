import { createHash } from 'node:crypto';
import { z } from 'zod';

// Compose files hand an unset `${VAR:-}` to the process as an empty string.
// For an optional setting with no default, empty means "not set" (the worker
// already reads it that way, apps/worker/src/email/config.ts). Settings with a
// default (NODE_ENV in particular) are not wrapped: an empty NODE_ENV must
// keep failing rather than fall back to development.
const emptyAsUnset = (value: unknown) =>
  typeof value === 'string' && value.trim() === '' ? undefined : value;
const optional = <T extends z.ZodTypeAny>(schema: T) =>
  z.preprocess(emptyAsUnset, schema.optional());

// A boolean setting. `z.coerce.boolean()` is `Boolean(value)`, so
// AI_ENABLED=false would read as true; accept true/false/1/0 (any case) and
// fail boot on anything else (C-15, A08-013). Local twin of contracts'
// queryBoolean: config does not depend on contracts.
const envBoolean = z.preprocess((value) => {
  if (typeof value === 'string') {
    const normalised = value.trim().toLowerCase();
    if (normalised === 'true' || normalised === '1') return true;
    if (normalised === 'false' || normalised === '0') return false;
  }
  return value;
}, z.boolean());

export const ServerEnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'staging', 'production']).default('development'),
  APP_NAME: z.string().default('TalentSphere'),
  APP_VERSION: z.string().default('0.1.0'),
  APP_URL: z.string().url().default('http://localhost:5173'),
  // Reserved, not read by any code yet (GAP-071).
  API_URL: z.string().url().default('http://localhost:4000'),
  PORT: z.coerce.number().default(4000),
  HOST: z.string().default('0.0.0.0'),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),
  // Reserved, not read: logs are always JSON (GAP-071).
  LOG_FORMAT: z.enum(['json', 'pretty']).default('json'),

  // Supabase. Reserved, not read: the app uses its own auth (ADR-019) and
  // reaches Postgres only through DATABASE_URL (GAP-071).
  SUPABASE_URL: z.string().url().default('https://localhost.supabase.co'),
  SUPABASE_ANON_KEY: z.string().default('dev-anon-key'),
  SUPABASE_SERVICE_ROLE_KEY: z.string().default('dev-service-role-key'),
  SUPABASE_JWKS_URL: optional(z.string().url()),

  // Database
  DATABASE_URL: z.string().default('postgresql://postgres:postgres@localhost:5432/postgres'),
  // Reserved, not read: migrations use DATABASE_URL (GAP-071).
  DIRECT_URL: optional(z.string()),
  // Identifies the expected hosted Supabase tenant; no credentials live here.
  SUPABASE_PROJECT_REF: optional(z.string().regex(/^[a-z0-9]{20}$/)),
  // Persistence backend: 'pg' (real Postgres, the product default) or
  // 'memory' (explicit non-durable Maps, tests only). Unset resolves to
  // memory when NODE_ENV=test, pg otherwise — see apps/api/src/storage.
  STORAGE: optional(z.enum(['pg', 'memory'])),

  // Security & Rate Limiting
  // TOKEN_SECRET signs session tokens. It is optional so local development works
  // without it (the domain layer then generates a random per-process key, so tokens
  // are unforgeable but do not survive a restart). If provided it must be at least
  // 32 characters. Production deployments should always set it.
  TOKEN_SECRET: optional(z.string().min(32)),
  // Password hashing work factor (PBKDF2-SHA512). Unset uses the domain default.
  // Deployed environments must not go below MIN_DEPLOYED_PBKDF2_ITERATIONS.
  PASSWORD_PBKDF2_ITERATIONS: optional(z.coerce.number().int().min(1000)),
  CORS_ALLOWED_ORIGINS: z.string().default('http://localhost:5173'),
  // Global limiter: requests per window per signed-in account (or per client
  // address for anonymous callers). The former default (100 per 15 minutes)
  // locked a normal user out after ~20 page views — one dashboard load makes
  // five API calls — and behind a load balancer every user shared one bucket.
  RATE_LIMIT_MAX_REQUESTS: z.coerce.number().int().positive().default(300),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().int().positive().default(60000),
  AUTH_RATE_LIMIT_MAX_REQUESTS: z.coerce.number().int().positive().default(10),
  // Failed sign-ins per account (email), from any client address, per 15
  // minutes. Successful sign-ins are not counted and clear the count.
  AUTH_ACCOUNT_FAILURE_MAX: z.coerce.number().int().positive().default(50),
  // Client address behind a reverse proxy / load balancer. Unset: the socket
  // address is the client (direct exposure). Set to the number of trusted
  // proxy hops (e.g. "1"), "true" to trust every X-Forwarded-For hop, or a
  // comma-separated list of proxy IPs/CIDRs. Without it, rate limits behind a
  // proxy key everyone to the proxy's address.
  TRUST_PROXY: optional(z.string()),

  // Storage. Reserved, not read: files use FILE_STORAGE (GAP-071).
  SUPABASE_BUCKET_AVATARS: z.string().default('avatars'),
  SUPABASE_BUCKET_RESUMES: z.string().default('resumes'),
  SUPABASE_BUCKET_COURSE_CONTENT: z.string().default('course-content'),
  SUPABASE_BUCKET_PORTFOLIO: z.string().default('portfolio'),

  // Uploaded files (ADR-020). 'local' keeps them on the API host's disk
  // (FILE_STORAGE_DIR, default a folder in the OS temp directory: set it for
  // files to outlive a reboot). 's3' uses any S3-compatible service through
  // the S3_* settings; fileStorageConfigProblems refuses a half-configured one.
  FILE_STORAGE: z.enum(['local', 's3']).default('local'),
  FILE_STORAGE_DIR: optional(z.string().min(1)),
  S3_ENDPOINT: optional(z.string().url()),
  S3_REGION: optional(z.string().min(1)),
  S3_BUCKET: optional(z.string().min(1)),
  S3_ACCESS_KEY_ID: optional(z.string().min(1)),
  S3_SECRET_ACCESS_KEY: optional(z.string().min(1)),
  // ClamAV daemon that scans every upload. Unset: deployed environments
  // refuse uploads; development and tests store them marked not_scanned.
  CLAMAV_HOST: optional(z.string().min(1)),
  CLAMAV_PORT: z.coerce.number().int().positive().default(3310),

  // Optional, server-only transactional email. 'none' fails closed in deployed
  // environments. Brevo is the only provider; it still needs a verified sender
  // domain (SPF/DKIM/DMARC at the DNS host) and a real mailbox test outside CI.
  EMAIL_PROVIDER: z.enum(['none', 'brevo']).default('none'),
  BREVO_API_KEY: optional(z.string().min(12)),
  EMAIL_FROM: optional(z.string().email()),
  EMAIL_FROM_NAME: optional(z.string().min(1)),
  EMAIL_REPLY_TO: optional(z.string().email()),

  // Billing. 'disabled' (default) refuses paid subscriptions honestly;
  // 'simulated' activates them WITHOUT payment for development and tests only
  // (refused in production by productionConfigProblems); 'stripe' sells them
  // through Stripe Checkout and mirrors Stripe's subscription state (needs the
  // STRIPE_* settings below; stripeConfigProblems refuses a half-configured one).
  BILLING_MODE: z.enum(['disabled', 'simulated', 'stripe']).default('disabled'),
  // Who may create an organization (GAP-221, ADR-041). Unset: 'admins_only'
  // in staging and production (closed beta, organizations are not verified),
  // 'self_serve' in development and test. See organizationCreationPolicy().
  ORGANIZATION_CREATION: optional(z.enum(['admins_only', 'self_serve'])),
  // HMAC-SHA256 secret for /api/v1/billing/webhook. Unset = the webhook is
  // not configured and refuses every call (it never accepts unsigned events).
  BILLING_WEBHOOK_SECRET: optional(z.string().min(16)),
  // Stripe (server-only; never sent to the browser). Secret or restricted key,
  // and the signing secret of this API's /api/v1/billing/stripe-webhook endpoint.
  STRIPE_SECRET_KEY: optional(
    z
      .string()
      .regex(/^(sk|rk)_(test|live)_[A-Za-z0-9]{16,}$/, 'must be a Stripe secret or restricted key')
  ),
  STRIPE_WEBHOOK_SECRET: optional(
    z.string().regex(/^whsec_[A-Za-z0-9]{16,}$/, 'must be a Stripe webhook signing secret (whsec_…)')
  ),
  // Stripe Price ids for each paid plan and cycle (server-side catalog: the
  // client never supplies a price or an amount).
  STRIPE_PRICE_CANDIDATE_PRO_MONTHLY: optional(z.string().regex(/^price_\w+$/)),
  STRIPE_PRICE_CANDIDATE_PRO_YEARLY: optional(z.string().regex(/^price_\w+$/)),
  STRIPE_PRICE_RECRUITER_STARTER_MONTHLY: optional(z.string().regex(/^price_\w+$/)),
  STRIPE_PRICE_RECRUITER_STARTER_YEARLY: optional(z.string().regex(/^price_\w+$/)),
  STRIPE_PRICE_RECRUITER_ENTERPRISE_MONTHLY: optional(z.string().regex(/^price_\w+$/)),
  STRIPE_PRICE_RECRUITER_ENTERPRISE_YEARLY: optional(z.string().regex(/^price_\w+$/)),

  // AI policy. Reserved, not read: no code checks these yet, so AI_ENABLED=false
  // does NOT turn AI features off today (GAP-071).
  AI_ENABLED: envBoolean.default(true),
  AI_FREE_USER_PAID_INFERENCE: envBoolean.default(false),
  AI_CLOUD_FALLBACK_ENABLED: envBoolean.default(false),
  AI_REQUEST_TIMEOUT_MS: z.coerce.number().default(30000),
});

export type ServerEnv = z.infer<typeof ServerEnvSchema>;

/**
 * Staging and production are deployed: reachable by people other than the
 * developer, so they get the same hardening (configuration refusals below,
 * Content-Security-Policy, internal error messages hidden from clients).
 */
export function isDeployed(env: Pick<ServerEnv, 'NODE_ENV'>): boolean {
  return env.NODE_ENV === 'production' || env.NODE_ENV === 'staging';
}

/** The effective organization-creation policy (GAP-221): admins only when deployed, unless set. */
export function organizationCreationPolicy(
  env: Pick<ServerEnv, 'NODE_ENV' | 'ORGANIZATION_CREATION'>
): 'admins_only' | 'self_serve' {
  return env.ORGANIZATION_CREATION ?? (isDeployed(env) ? 'admins_only' : 'self_serve');
}

/**
 * Settings that are optional for local development but mandatory once
 * deployed, where a missing value would silently weaken security:
 * - TOKEN_SECRET: without it every process invents its own signing key, so
 *   sessions die on each restart and two replicas reject each other's tokens.
 * - STORAGE=memory: would run on non-durable state.
 * - default database credentials: the schema default is a local dev DSN.
 * - the test secrets published in this repository (TOKEN_SECRET,
 *   BILLING_WEBHOOK_SECRET).
 * Production only (staging may need them for demos and testing):
 * - BILLING_MODE=simulated, and a localhost CORS origin.
 *
 * Enforced by the process entry point (apps/api/src/index.ts), which refuses
 * to start; buildApp() itself stays a composable factory for tests.
 */
/**
 * SHA-256 of the secrets published in this repository for tests
 * (test-secrets.mjs). Anyone can read them, so a deployment using one is as
 * good as unsigned: with the token secret, anyone can mint a platform-admin
 * session. Only the hashes live here; tests/unit/production-config.test.ts checks they
 * still match the file.
 */
export const PUBLISHED_TEST_SECRET_SHA256: ReadonlySet<string> = new Set([
  'd0df1b94a32a90941b5a75ce05c8e84b8f8c34e1064fc6431df64ed52ff430c3', // TEST_TOKEN_SECRET
  'd042feab86b525c2db643c6e507e006cce35a51533fddb1801fe2b4391d34f62', // TEST_WEBHOOK_SECRET
]);

/** OWASP 2023 minimum for PBKDF2-HMAC-SHA512. Must equal the domain default
 * (packages/domain/src/auth.ts PBKDF2_DEFAULT_ITERATIONS); tests/unit/production-config.test.ts checks that. */
export const MIN_DEPLOYED_PBKDF2_ITERATIONS = 210_000;

const isPublishedTestSecret = (value: string | undefined) =>
  !!value && PUBLISHED_TEST_SECRET_SHA256.has(createHash('sha256').update(value).digest('hex'));

/**
 * Settings BILLING_MODE=stripe cannot work without. Checked at boot in every
 * environment: selling plans with a missing key or webhook secret would either
 * fail at the first purchase or, worse, accept unverifiable events.
 */
export function stripeConfigProblems(env: ServerEnv): string[] {
  if (env.BILLING_MODE !== 'stripe') return [];
  const problems: string[] = [];
  if (!env.STRIPE_SECRET_KEY) problems.push('BILLING_MODE=stripe requires STRIPE_SECRET_KEY');
  if (!env.STRIPE_WEBHOOK_SECRET) {
    problems.push('BILLING_MODE=stripe requires STRIPE_WEBHOOK_SECRET');
  }
  const prices = [
    env.STRIPE_PRICE_CANDIDATE_PRO_MONTHLY,
    env.STRIPE_PRICE_CANDIDATE_PRO_YEARLY,
    env.STRIPE_PRICE_RECRUITER_STARTER_MONTHLY,
    env.STRIPE_PRICE_RECRUITER_STARTER_YEARLY,
    env.STRIPE_PRICE_RECRUITER_ENTERPRISE_MONTHLY,
    env.STRIPE_PRICE_RECRUITER_ENTERPRISE_YEARLY,
  ].filter(Boolean) as string[];
  if (prices.length === 0) {
    problems.push('BILLING_MODE=stripe requires at least one STRIPE_PRICE_* id');
  }
  if (new Set(prices).size !== prices.length) {
    problems.push('STRIPE_PRICE_* ids must be distinct: one price cannot grant two plans');
  }
  return problems;
}

/** Settings FILE_STORAGE=s3 cannot work without. Checked at boot in every environment. */
export function fileStorageConfigProblems(env: ServerEnv): string[] {
  if (env.FILE_STORAGE !== 's3') return [];
  const missing = (
    ['S3_ENDPOINT', 'S3_REGION', 'S3_BUCKET', 'S3_ACCESS_KEY_ID', 'S3_SECRET_ACCESS_KEY'] as const
  ).filter((key) => !env[key]);
  return missing.length ? [`FILE_STORAGE=s3 requires ${missing.join(', ')}`] : [];
}

/** True when deployed email delivery is fully configured. The single gate the API routes use. */
export function emailDeliveryConfigured(env: ServerEnv): boolean {
  return (
    env.EMAIL_PROVIDER === 'brevo' &&
    !!env.BREVO_API_KEY &&
    !!env.EMAIL_FROM &&
    env.APP_URL.startsWith('https://')
  );
}

function isHttpsOrigin(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.origin === value;
  } catch {
    return false;
  }
}

export function productionConfigProblems(env: ServerEnv): string[] {
  if (!isDeployed(env)) return [];
  const where = env.NODE_ENV;
  const problems: string[] = [];
  if (!env.TOKEN_SECRET) {
    problems.push(`TOKEN_SECRET is required in ${where} (>= 32 random characters)`);
  } else if (isPublishedTestSecret(env.TOKEN_SECRET)) {
    problems.push(
      `TOKEN_SECRET is the test secret published in this repository; generate a new one for ${where}`
    );
  }
  if (isPublishedTestSecret(env.BILLING_WEBHOOK_SECRET)) {
    problems.push(
      `BILLING_WEBHOOK_SECRET is the test secret published in this repository; generate a new one for ${where}`
    );
  }
  if (env.STORAGE === 'memory') {
    problems.push(`STORAGE=memory is not allowed in ${where} (data would be lost on restart)`);
  }
  if (env.LOG_LEVEL === 'debug' || env.LOG_LEVEL === 'trace') {
    problems.push(
      `LOG_LEVEL=${env.LOG_LEVEL} is not allowed in ${where}; use info, warn or error (verbose logs can leak personal data)`
    );
  }
  // GAP-072: behind a proxy, an unset TRUST_PROXY puts every anonymous caller
  // in the proxy's rate-limit bucket. Deployed hosts must say which it is:
  // the number of proxy hops (e.g. 1), or "false" when clients connect directly.
  if (env.TRUST_PROXY === undefined || env.TRUST_PROXY.trim() === '') {
    problems.push(
      `TRUST_PROXY must be set in ${where}: the number of proxy hops in front of the API (e.g. 1), or false when clients connect directly`
    );
  }
  if (
    env.PASSWORD_PBKDF2_ITERATIONS !== undefined &&
    env.PASSWORD_PBKDF2_ITERATIONS < MIN_DEPLOYED_PBKDF2_ITERATIONS
  ) {
    problems.push(
      `PASSWORD_PBKDF2_ITERATIONS=${env.PASSWORD_PBKDF2_ITERATIONS} is below ${MIN_DEPLOYED_PBKDF2_ITERATIONS} in ${where}; weak password hashes`
    );
  }
  if (/postgres:postgres@localhost/.test(env.DATABASE_URL)) {
    problems.push('DATABASE_URL still points at the local development default');
  }
  // The API's single-writer guarantee is a session-level advisory lock held on
  // one retained connection (apps/api/src/storage, ADR-015). Behind a
  // transaction-mode pooler (Supabase/Supavisor or PgBouncer on 6543, or
  // pgbouncer=true) consecutive statements may run on different server
  // backends, so the lock proves nothing. Checked for every deployed URL,
  // whether or not SUPABASE_PROJECT_REF is set.
  try {
    const url = new URL(env.DATABASE_URL);
    const host = url.hostname.toLowerCase();
    const supabaseHost = host.endsWith('.supabase.co') || host.endsWith('.supabase.com');
    if ((supabaseHost && url.port === '6543') || url.searchParams.get('pgbouncer') === 'true') {
      problems.push(
        'DATABASE_URL uses a transaction-mode pooler (port 6543 / pgbouncer=true); the API writer lock needs a session-mode or direct connection (ADR-015)'
      );
    }
  } catch {
    // Not a URL: the Supabase check below reports it when a project ref is set.
  }
  if (env.SUPABASE_PROJECT_REF) {
    // Supabase direct connections have the project ref in the host; session/
    // transaction poolers use postgres.<ref> in their database username.
    // Refuse a wrong database rather than writing TalentSphere data elsewhere.
    try {
      const url = new URL(env.DATABASE_URL);
      const hostname = url.hostname.toLowerCase();
      const username = decodeURIComponent(url.username).toLowerCase();
      const ref = env.SUPABASE_PROJECT_REF;
      const isExpected =
        hostname === `db.${ref}.supabase.co` ||
        ((hostname.endsWith('.pooler.supabase.com') ||
          hostname.endsWith('.pooler.supabase.co')) &&
          username === `postgres.${ref}`);
      if (!isExpected) {
        problems.push('DATABASE_URL does not match SUPABASE_PROJECT_REF');
      }
      if (url.searchParams.get('sslmode') !== 'verify-full') {
        problems.push('Hosted Supabase DATABASE_URL must set sslmode=verify-full');
      }
    } catch {
      problems.push('Hosted Supabase DATABASE_URL is not a valid URL');
    }
  }
  if (env.EMAIL_PROVIDER === 'brevo') {
    if (!env.BREVO_API_KEY || !env.EMAIL_FROM) {
      problems.push('EMAIL_PROVIDER=brevo requires BREVO_API_KEY and EMAIL_FROM');
    }
    if (!env.APP_URL.startsWith('https://')) {
      problems.push('Email reference links require an HTTPS APP_URL in deployed environments');
    }
  }
  if (env.BILLING_MODE === 'stripe') {
    if (!env.APP_URL.startsWith('https://')) {
      problems.push('Stripe Checkout return links require an HTTPS APP_URL in deployed environments');
    }
  }
  if (env.NODE_ENV === 'production') {
    if (env.BILLING_MODE === 'stripe' && /^(sk|rk)_test_/.test(env.STRIPE_SECRET_KEY ?? '')) {
      problems.push('STRIPE_SECRET_KEY is a test-mode key: production would take no real payments');
    }
    if (env.BILLING_MODE === 'simulated') {
      problems.push('BILLING_MODE=simulated activates paid plans without payment');
    }
    if (/localhost/.test(env.CORS_ALLOWED_ORIGINS)) {
      problems.push('CORS_ALLOWED_ORIGINS still allows localhost in production');
    }
    // The browser sends an exact origin, so '*', a path or a trailing slash never
    // matches, and a plain-http site could be altered on the way to the visitor.
    const badOrigins = env.CORS_ALLOWED_ORIGINS.split(',')
      .map((origin) => origin.trim())
      .filter((origin) => !isHttpsOrigin(origin) && !/localhost/.test(origin));
    if (badOrigins.length > 0) {
      problems.push(
        `CORS_ALLOWED_ORIGINS must list exact https origins such as https://app.example.com, not: ${badOrigins.join(', ')}`
      );
    }
  }
  problems.push(...stripeConfigProblems(env));
  return problems;
}

export function validateServerEnv(
  env: Record<string, string | undefined> = process.env
): ServerEnv {
  const result = ServerEnvSchema.safeParse(env);
  if (!result.success) {
    const issues = result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join(', ');
    throw new Error(`Invalid server environment configuration: ${issues}`);
  }
  return result.data;
}
