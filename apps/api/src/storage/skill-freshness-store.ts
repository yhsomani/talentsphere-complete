import type pg from 'pg';
import type { SkillFreshnessRecord } from '@talentsphere/domain';

/**
 * A candidate's listed skills and how fresh each is (F-123, BR-225..BR-232,
 * migration 00025; GAP-040, ADR-040). The Profile and Career screens read
 * them. Same shape as the portfolio and résumé stores: the API keeps records
 * in Maps as a read model (talent segmentation and AI context read them
 * synchronously); this store is the write-through source of truth the Maps
 * are rebuilt from at boot. One row per candidate profile and skill.
 */
export interface SkillFreshnessStore {
  loadAll(): Promise<SkillFreshnessRecord[]>;
  /** Inserts or replaces the candidate's record for that skill. */
  save(record: SkillFreshnessRecord): Promise<void>;
  /** Removes every record of the candidate profile. */
  eraseCandidate(candidateProfileId: string): Promise<void>;
}

/** Memory mode keeps nothing across restarts; the Maps in server.ts are the data. */
export class MemorySkillFreshnessStore implements SkillFreshnessStore {
  async loadAll(): Promise<SkillFreshnessRecord[]> {
    return [];
  }
  async save(): Promise<void> {}
  async eraseCandidate(): Promise<void> {}
}

interface Row {
  id: string;
  candidate_id: string;
  skill_id: string;
  category: SkillFreshnessRecord['category'];
  last_verified_at: Date;
  freshness_score: number;
  freshness_band: SkillFreshnessRecord['freshnessBand'];
  is_demoted: boolean;
  verification_source: SkillFreshnessRecord['verificationSource'];
  created_at: Date;
  updated_at: Date;
}

const iso = (d: Date) => new Date(d).toISOString();

export class PgSkillFreshnessStore implements SkillFreshnessStore {
  constructor(private readonly pool: pg.Pool) {}

  async loadAll(): Promise<SkillFreshnessRecord[]> {
    const rows = await this.pool.query<Row>(
      'SELECT * FROM public.skill_freshness ORDER BY created_at, id'
    );
    return rows.rows.map((r) => ({
      id: r.id,
      candidateId: r.candidate_id,
      skillId: r.skill_id,
      category: r.category,
      lastVerifiedAt: iso(r.last_verified_at),
      freshnessScore: r.freshness_score,
      freshnessBand: r.freshness_band,
      isDemoted: r.is_demoted,
      verificationSource: r.verification_source,
      createdAt: iso(r.created_at),
      updatedAt: iso(r.updated_at),
    }));
  }

  async save(r: SkillFreshnessRecord): Promise<void> {
    await this.pool.query(
      `INSERT INTO public.skill_freshness
         (id, candidate_id, skill_id, category, last_verified_at, freshness_score,
          freshness_band, is_demoted, verification_source, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       ON CONFLICT (candidate_id, skill_id) DO UPDATE SET
         id = EXCLUDED.id, category = EXCLUDED.category,
         last_verified_at = EXCLUDED.last_verified_at,
         freshness_score = EXCLUDED.freshness_score, freshness_band = EXCLUDED.freshness_band,
         is_demoted = EXCLUDED.is_demoted, verification_source = EXCLUDED.verification_source,
         created_at = EXCLUDED.created_at, updated_at = EXCLUDED.updated_at`,
      [
        r.id,
        r.candidateId,
        r.skillId,
        r.category,
        r.lastVerifiedAt,
        r.freshnessScore,
        r.freshnessBand,
        r.isDemoted,
        r.verificationSource,
        r.createdAt,
        r.updatedAt,
      ]
    );
  }

  async eraseCandidate(candidateProfileId: string): Promise<void> {
    await this.pool.query('DELETE FROM public.skill_freshness WHERE candidate_id = $1', [
      candidateProfileId,
    ]);
    await this.pool.query('DELETE FROM public.skill_freshness_history WHERE candidate_id = $1', [
      candidateProfileId,
    ]);
  }
}
