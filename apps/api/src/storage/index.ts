import pg from 'pg';
import {
  MemoryJobStore,
  createPgJobStore,
  limitStatementTime,
  type JobStore,
} from '@talentsphere/domain';
import { MemoryCoreStore, PgCoreStore, type CoreStore } from './core-store.js';
import { watchedClient } from './watched-client.js';
import {
  MemoryAccountMetadataStore,
  PgAccountMetadataStore,
  type AccountMetadataStore,
} from './account-store.js';
import {
  MemoryErasureRequestStore,
  PgErasureRequestStore,
  type ErasureRequestStore,
} from './erasure-store.js';

export * from './core-store.js';
import {
  MemorySavedSearchStore,
  PgSavedSearchStore,
  type SavedSearchStore,
} from './saved-search-store.js';
import { MemorySavedJobStore, PgSavedJobStore, type SavedJobStore } from './saved-job-store.js';
import {
  MemoryPasswordResetStore,
  PgPasswordResetStore,
  type PasswordResetStore,
} from './password-reset-store.js';
import { MemoryFileStore, PgFileStore, type FileStore } from './file-store.js';
import { MemoryPortfolioStore, PgPortfolioStore, type PortfolioStore } from './portfolio-store.js';
import { MemoryResumeStore, PgResumeStore, type ResumeStore } from './resume-store.js';
import {
  MemorySkillFreshnessStore,
  PgSkillFreshnessStore,
  type SkillFreshnessStore,
} from './skill-freshness-store.js';
import {
  MemorySegmentationStore,
  PgSegmentationStore,
  type SegmentationStore,
} from './segmentation-store.js';
import {
  MemorySkillRelationshipStore,
  PgSkillRelationshipStore,
  type SkillRelationshipStore,
} from './skill-relationship-store.js';
import { MemoryLmsStore, PgLmsStore, type LmsStore } from './lms-store.js';
import { MemoryChallengeStore, PgChallengeStore, type ChallengeStore } from './challenge-store.js';
import {
  MemoryModerationStore,
  PgModerationStore,
  type ModerationStore,
} from './moderation-store.js';
import { MemoryInterviewStore, PgInterviewStore, type InterviewStore } from './interview-store.js';
import { MemorySalaryStore, PgSalaryStore, type SalaryStore } from './salary-store.js';
import {
  MemoryAdminAuditStore,
  PgAdminAuditStore,
  type AdminAuditStore,
} from './admin-audit-store.js';
import {
  MemoryFeatureFlagStore,
  PgFeatureFlagStore,
  type FeatureFlagStore,
} from './feature-flag-store.js';
import {
  MemorySignInEventStore,
  PgSignInEventStore,
  type SignInEventStore,
} from './sign-in-event-store.js';
import { MemoryBillingStore, PgBillingStore, type BillingStore } from './billing-store.js';
import {
  MemoryApplicationDraftStore,
  PgApplicationDraftStore,
  type ApplicationDraftStore,
} from './application-draft-store.js';

import { MemoryJobAlertStore, PgJobAlertStore, type JobAlertStore } from './job-alert-store.js';
import {
  MemoryCareerGoalStore,
  PgCareerGoalStore,
  type CareerGoalStore,
} from './career-goal-store.js';
import {
  MemoryConnectionStore,
  PgConnectionStore,
  type ConnectionStore,
} from './connection-store.js';

import {
  MemoryJobTemplateStore,
  PgJobTemplateStore,
  type JobTemplateStore,
} from './job-template-store.js';

export type { BillingStore, BillingEventRecord, BillingStateWrite } from './billing-store.js';

// Phase 1 (production audit): the API's only persistence boundary. Two modes,
// both honest:
//   pg     — real Postgres; boot fails fast when the database is unreachable.
//   memory — the extracted in-process Maps; explicitly opt-in, non-durable,
//            and reported as "no database" wherever health is measured.
// There is deliberately no automatic fallback from pg to memory: losing the
// database must be visible, never silent.

export type StorageMode = 'pg' | 'memory';

export interface StorageHealth {
  ok: boolean;
  latencyMs: number | null;
  detail: string;
}

export interface Storage {
  readonly mode: StorageMode;
  /**
   * Background-job store (SSOT §13.5 ADR-009): durable in pg mode, in-process
   * in memory mode — same honesty rule as entity data.
   */
  readonly jobs: JobStore;
  /**
   * Core-loop entities (users, profiles, organizations, jobs, applications,
   * evidence, work history) — ADR-015. Durable in pg mode only.
   */
  readonly core: CoreStore;
  readonly erasureRequests: ErasureRequestStore;
  readonly accountMetadata: AccountMetadataStore;
  readonly savedSearches: SavedSearchStore;
  readonly savedJobs: SavedJobStore;
  /** Job templates (F-37, migration 00022). */
  readonly jobTemplates: JobTemplateStore;
  /** Saved-search job alerts (F-32, migration 00018). */
  readonly jobAlerts: JobAlertStore;
  /** Career goals (plan TS-13, migration 00066). */
  readonly careerGoals: CareerGoalStore;
  /** Professional connections (F-09, migrations 00010 and 00057). */
  readonly connections: ConnectionStore;
  /** Administrator action trail (F-17, BR-067): durable in pg mode only. */
  readonly adminAudit: AdminAuditStore;
  /** Sign-in history (ADR-056, migration 00070): durable in pg mode only. */
  readonly signInEvents: SignInEventStore;
  /** Platform feature flags (F-35): durable in pg mode only. */
  readonly featureFlags: FeatureFlagStore;
  /** Subscriptions, invoices, entitlements, Stripe mapping and billing events (F-16). */
  readonly billing: BillingStore;
  /** Application drafts and version history (F-36, migration 00019). */
  readonly applicationDrafts: ApplicationDraftStore;
  /** Password reset tokens, stored as hashes (ADR-019, migration 00058). */
  readonly passwordResets: PasswordResetStore;
  /** Uploaded file metadata (ADR-020, migration 00059); bytes are in the ObjectStore. */
  readonly files: FileStore;
  /** Portfolio projects (F-26, migration 00011; plan TS-03). */
  readonly portfolio: PortfolioStore;
  /** Résumés and exports (F-13, migration 00009; T-007, ADR-038). */
  readonly resumes: ResumeStore;
  /** Listed skills and their freshness (F-123, migration 00025; GAP-040, ADR-040). */
  readonly skillFreshness: SkillFreshnessStore;
  /** Talent classifications and declared stealth (F-160, migration 00040). */
  readonly segmentations: SegmentationStore;
  /** The curated skill graph (F-84, migration 00002; GAP-040, ADR-040). */
  readonly skillRelationships: SkillRelationshipStore;
  /** Courses, enrolments, lesson progress and certificates (F-07, 00005/00021/00062; plan TS-03). */
  readonly lms: LmsStore;
  /** Coding challenges, assessment sessions and submissions (F-08, 00004/00063; plan TS-03). */
  readonly challenges: ChallengeStore;
  /** Moderation reports and appeals (F-24, 00017/00064; plan TS-03). */
  readonly moderation: ModerationStore;
  /** Technical interviews: questions, assessments, scorecards, AI feedback (00026; CF-43). */
  readonly interviews: InterviewStore;
  /** Salary reports (00023; CF-43). */
  readonly salaries: SalaryStore;
  /** Live round-trip check against the backing store — never cached, never assumed. */
  health(): Promise<StorageHealth>;
  /** Claim a session-level advisory lease before hydrating the in-memory read model. */
  acquireWriterLease(): Promise<void>;
  /** A lost lease must make the API refuse further traffic. */
  writerLeaseHealthy(): boolean;
  /**
   * Registers a callback run once when an acquired writer lease is lost (its
   * session errored or ended). Not called by close(). The process entry point
   * uses it to exit so the supervisor restarts the API (C-07).
   */
  onWriterLeaseLost(listener: () => void): void;
  /** Measured worker liveness, not merely queue/database reachability. */
  workerHeartbeat(): Promise<{ alive: boolean; lastSeenAt: string | null }>;
  close(): Promise<void>;
}

/** Strips credentials from a DSN so it is safe to log. */
function redactDsn(dsn: string): string {
  return dsn.replace(/:[^:@/]*@/, ':***@');
}

class PgStorage implements Storage {
  readonly mode = 'pg' as const;
  readonly jobs: JobStore;
  readonly core: CoreStore;
  readonly erasureRequests: ErasureRequestStore;
  readonly accountMetadata: AccountMetadataStore;
  readonly savedSearches: SavedSearchStore;
  readonly savedJobs: SavedJobStore;
  /** Job templates (F-37, migration 00022). */
  readonly jobTemplates: JobTemplateStore;
  readonly jobAlerts: JobAlertStore;
  readonly careerGoals: CareerGoalStore;
  readonly connections: ConnectionStore;
  readonly adminAudit: AdminAuditStore;
  /** Platform feature flags (F-35): durable in pg mode only. */
  readonly featureFlags: FeatureFlagStore;
  readonly signInEvents: SignInEventStore;
  readonly billing: BillingStore;
  readonly applicationDrafts: ApplicationDraftStore;
  readonly passwordResets: PasswordResetStore;
  readonly files: FileStore;
  readonly portfolio: PortfolioStore;
  readonly resumes: ResumeStore;
  readonly skillFreshness: SkillFreshnessStore;
  readonly segmentations: SegmentationStore;
  readonly skillRelationships: SkillRelationshipStore;
  readonly lms: LmsStore;
  readonly challenges: ChallengeStore;
  readonly moderation: ModerationStore;
  readonly interviews: InterviewStore;
  readonly salaries: SalaryStore;
  private readonly pool: pg.Pool;
  private readonly target: string;
  private writerLease: pg.PoolClient | null = null;
  private writerLeaseLost = false;
  private writerLeaseStarted = false;
  private closing = false;
  private readonly leaseLostListeners: Array<() => void> = [];

  constructor(databaseUrl: string) {
    this.target = redactDsn(databaseUrl);
    this.pool = new pg.Pool({
      // After a write with an unknown outcome the read model cannot be trusted:
      // the same stop and restart as a lost writer lease rebuilds it.
      Client: watchedClient(() => this.markWriterLeaseLost()),
      connectionString: databaseUrl,
      onConnect: limitStatementTime,
      // Fail fast: an unreachable host must not hang the boot check.
      connectionTimeoutMillis: 5000,
      idleTimeoutMillis: 30_000,
      // TCP keepalive: a silent network partition then errors the retained
      // writer-lease session instead of leaving it looking healthy (C-07).
      // Without an initial delay pg passes 0, which means the OS default idle
      // time (Linux: 7200 s). With 10 s idle, detection is about 10 s plus the
      // OS probe interval x count (Linux defaults 75 s x 9, about 11 min), and
      // the first probe also keeps NAT state warm (K-10).
      keepAlive: true,
      keepAliveInitialDelayMillis: 10_000,
    });
    // Idle clients die on restarts and network blips; without a listener the
    // pool's 'error' event would crash the process.
    this.pool.on('error', (err: Error) => {
      console.error(`[storage] idle postgres client error: ${err.message}`);
    });
    // One pool, one boundary: dispatch enqueues and health checks share it.
    this.jobs = createPgJobStore((sql, params) => this.pool.query(sql, params));
    this.core = new PgCoreStore(this.pool);
    this.erasureRequests = new PgErasureRequestStore(this.pool);
    this.accountMetadata = new PgAccountMetadataStore(this.pool);
    this.savedSearches = new PgSavedSearchStore(this.pool);
    this.jobAlerts = new PgJobAlertStore(this.pool);
    this.careerGoals = new PgCareerGoalStore(this.pool);
    this.connections = new PgConnectionStore(this.pool);
    this.savedJobs = new PgSavedJobStore(this.pool);
    this.jobTemplates = new PgJobTemplateStore(this.pool);
    this.adminAudit = new PgAdminAuditStore(this.pool);
    this.signInEvents = new PgSignInEventStore(this.pool);
    this.featureFlags = new PgFeatureFlagStore(this.pool);
    this.billing = new PgBillingStore(this.pool);
    this.applicationDrafts = new PgApplicationDraftStore(this.pool);
    this.passwordResets = new PgPasswordResetStore(this.pool);
    this.files = new PgFileStore(this.pool);
    this.portfolio = new PgPortfolioStore(this.pool);
    this.resumes = new PgResumeStore(this.pool);
    this.skillFreshness = new PgSkillFreshnessStore(this.pool);
    this.segmentations = new PgSegmentationStore(this.pool);
    this.skillRelationships = new PgSkillRelationshipStore(this.pool);
    this.lms = new PgLmsStore(this.pool);
    this.challenges = new PgChallengeStore(this.pool);
    this.moderation = new PgModerationStore(this.pool);
    this.interviews = new PgInterviewStore(this.pool);
    this.salaries = new PgSalaryStore(this.pool);
  }

  async acquireWriterLease(): Promise<void> {
    if (this.writerLeaseStarted) {
      throw new Error('The exclusive API writer lease was already initialized.');
    }
    this.writerLeaseStarted = true;
    const client = await this.pool.connect();
    try {
      // Advisory locks are scoped to THIS database and this retained session.
      // Lock key pair is reserved for the TalentSphere API read-model writer.
      const result = await client.query<{ acquired: boolean }>(
        'SELECT pg_try_advisory_lock(718201, 1) AS acquired'
      );
      if (!result.rows[0]?.acquired) {
        throw new Error(
          'A second API writer is already connected to this database. ' +
            'The hydrated read model supports one API instance only (ADR-015).'
        );
      }
      client.on('error', () => this.markWriterLeaseLost());
      client.on('end', () => this.markWriterLeaseLost());
      this.writerLease = client;
    } catch (error) {
      client.release();
      this.writerLeaseLost = true;
      throw error;
    }
  }

  writerLeaseHealthy(): boolean {
    return this.writerLeaseStarted && this.writerLease !== null && !this.writerLeaseLost;
  }

  onWriterLeaseLost(listener: () => void): void {
    this.leaseLostListeners.push(listener);
  }

  private markWriterLeaseLost(): void {
    const first = !this.writerLeaseLost;
    this.writerLeaseLost = true;
    // Once, and never for our own shutdown (releasing the client ends it).
    if (!first || this.closing) return;
    for (const listener of this.leaseLostListeners) {
      try {
        listener();
      } catch (err) {
        console.error(`[storage] writer-lease-lost listener failed: ${String(err)}`);
      }
    }
  }

  async workerHeartbeat(): Promise<{ alive: boolean; lastSeenAt: string | null }> {
    try {
      const result = await this.pool.query<{
        last_seen_at: Date;
        age_seconds: number;
      }>(
        'SELECT last_seen_at, EXTRACT(EPOCH FROM (now() - last_seen_at))::float8 AS age_seconds FROM public.worker_health WHERE id = 1'
      );
      const row = result.rows[0];
      if (!row) return { alive: false, lastSeenAt: null };
      return {
        alive: row.age_seconds >= -5 && row.age_seconds <= 45,
        lastSeenAt: new Date(row.last_seen_at).toISOString(),
      };
    } catch {
      return { alive: false, lastSeenAt: null };
    }
  }

  async health(): Promise<StorageHealth> {
    const started = Date.now();
    if (this.writerLeaseStarted && !this.writerLeaseHealthy()) {
      return {
        ok: false,
        latencyMs: null,
        detail: 'Exclusive API writer lease lost or a write left unanswered; restart required.',
      };
    }
    try {
      await this.pool.query('SELECT 1');
      const latencyMs = Date.now() - started;
      return { ok: true, latencyMs, detail: `${this.target} (SELECT 1 in ${latencyMs}ms)` };
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      return { ok: false, latencyMs: null, detail: `${this.target}: ${message}` };
    }
  }

  async close(): Promise<void> {
    this.closing = true;
    const lease = this.writerLease;
    this.writerLease = null;
    if (lease) {
      try {
        if (!this.writerLeaseLost) {
          await lease.query('SELECT pg_advisory_unlock(718201, 1)');
        }
      } finally {
        lease.release();
      }
    }
    await this.pool.end();
  }
}

class MemoryStorage implements Storage {
  readonly mode = 'memory' as const;
  readonly jobs: JobStore = new MemoryJobStore();
  readonly core: CoreStore = new MemoryCoreStore(this.jobs);
  readonly erasureRequests: ErasureRequestStore = new MemoryErasureRequestStore();
  readonly accountMetadata: AccountMetadataStore = new MemoryAccountMetadataStore();
  readonly savedSearches: SavedSearchStore = new MemorySavedSearchStore();
  readonly savedJobs: SavedJobStore = new MemorySavedJobStore();
  readonly jobTemplates: JobTemplateStore = new MemoryJobTemplateStore();
  readonly jobAlerts: JobAlertStore = new MemoryJobAlertStore();
  readonly careerGoals: CareerGoalStore = new MemoryCareerGoalStore();
  readonly connections: ConnectionStore = new MemoryConnectionStore();
  readonly adminAudit: AdminAuditStore = new MemoryAdminAuditStore();
  readonly signInEvents: SignInEventStore = new MemorySignInEventStore();
  readonly featureFlags: FeatureFlagStore = new MemoryFeatureFlagStore();
  readonly billing: BillingStore = new MemoryBillingStore();
  readonly applicationDrafts: ApplicationDraftStore = new MemoryApplicationDraftStore();
  readonly passwordResets: PasswordResetStore = new MemoryPasswordResetStore(this.jobs);
  readonly files: FileStore = new MemoryFileStore();
  readonly portfolio: PortfolioStore = new MemoryPortfolioStore();
  readonly resumes: ResumeStore = new MemoryResumeStore();
  readonly skillFreshness: SkillFreshnessStore = new MemorySkillFreshnessStore();
  readonly segmentations: SegmentationStore = new MemorySegmentationStore();
  readonly skillRelationships: SkillRelationshipStore = new MemorySkillRelationshipStore();
  readonly lms: LmsStore = new MemoryLmsStore();
  readonly challenges: ChallengeStore = new MemoryChallengeStore();
  readonly moderation: ModerationStore = new MemoryModerationStore();
  readonly interviews: InterviewStore = new MemoryInterviewStore();
  readonly salaries: SalaryStore = new MemorySalaryStore();

  health(): Promise<StorageHealth> {
    return Promise.resolve({
      ok: false,
      latencyMs: null,
      detail: 'in-memory storage (STORAGE=memory): no database; data is lost on restart',
    });
  }

  async acquireWriterLease(): Promise<void> {
    // Memory storage has no database and is only allowed in tests/development.
  }

  writerLeaseHealthy(): boolean {
    return true;
  }

  onWriterLeaseLost(): void {
    // No lease in memory mode, so it can never be lost.
  }

  async workerHeartbeat(): Promise<{ alive: boolean; lastSeenAt: string | null }> {
    return { alive: false, lastSeenAt: null };
  }

  async close(): Promise<void> {
    // Nothing to close.
  }
}

/**
 * Resolution order: explicit env.STORAGE → process.env.STORAGE (buildApp
 * calls with a partial env do not carry it) → NODE_ENV, so the vitest suite
 * runs without a database while every other environment defaults to pg.
 */
export function createStorage(env: {
  STORAGE?: StorageMode;
  DATABASE_URL: string;
  NODE_ENV: string;
}): Storage {
  const fromProcess =
    process.env.STORAGE === 'pg' || process.env.STORAGE === 'memory'
      ? process.env.STORAGE
      : undefined;
  const mode: StorageMode =
    env.STORAGE ?? fromProcess ?? (env.NODE_ENV === 'test' ? 'memory' : 'pg');
  return mode === 'pg' ? new PgStorage(env.DATABASE_URL) : new MemoryStorage();
}
