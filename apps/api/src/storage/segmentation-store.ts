import type pg from 'pg';
import type { CandidateSegmentation } from '@talentsphere/domain';

/** A stored classification and the profile it belongs to. */
export interface StoredSegmentation {
  profileId: string;
  /** `candidateId` holds the account id. */
  segmentation: CandidateSegmentation;
}

/**
 * Talent classifications (F-160, migration 00040), one row per candidate
 * profile. A declared stealth is one of them, so it has to outlive a restart:
 * the API writes here first and rebuilds its Map from these rows at boot.
 */
export interface SegmentationStore {
  loadAll(): Promise<StoredSegmentation[]>;
  /** Inserts or replaces the profile's classification. */
  save(profileId: string, segmentation: CandidateSegmentation): Promise<void>;
  eraseCandidate(profileId: string): Promise<void>;
}

/** Memory mode keeps nothing across restarts; the Map in server.ts is the data. */
export class MemorySegmentationStore implements SegmentationStore {
  async loadAll(): Promise<StoredSegmentation[]> {
    return [];
  }
  async save(): Promise<void> {}
  async eraseCandidate(): Promise<void> {}
}

interface Row {
  id: string;
  candidate_id: string;
  user_id: string;
  specialization: CandidateSegmentation['specialization'];
  seniority_tier: CandidateSegmentation['seniorityTier'];
  engagement_segment: CandidateSegmentation['engagementSegment'];
  readiness_band: CandidateSegmentation['readinessBand'];
  confidence_score: string;
  primary_skills: string[];
  years_of_experience: string;
  classified_at: Date;
  updated_at: Date;
}

const iso = (d: Date) => new Date(d).toISOString();
/** The domain's ids are `seg_<uuid>`; the column is a uuid. */
const ID_PREFIX = 'seg_';

export class PgSegmentationStore implements SegmentationStore {
  constructor(private readonly pool: pg.Pool) {}

  async loadAll(): Promise<StoredSegmentation[]> {
    const result = await this.pool.query<Row>(
      `SELECT s.*, p.user_id FROM public.candidate_segmentations s
         JOIN public.profiles p ON p.id = s.candidate_id
        ORDER BY s.classified_at, s.id`
    );
    return result.rows.map((r) => ({
      profileId: r.candidate_id,
      segmentation: {
        id: `${ID_PREFIX}${r.id}`,
        candidateId: r.user_id,
        specialization: r.specialization,
        seniorityTier: r.seniority_tier,
        engagementSegment: r.engagement_segment,
        readinessBand: r.readiness_band,
        confidenceScore: Number(r.confidence_score),
        primarySkills: r.primary_skills,
        yearsOfExperience: Number(r.years_of_experience),
        classifiedAt: iso(r.classified_at),
        updatedAt: iso(r.updated_at),
      },
    }));
  }

  async save(profileId: string, s: CandidateSegmentation): Promise<void> {
    await this.pool.query(
      `INSERT INTO public.candidate_segmentations
         (id, candidate_id, specialization, seniority_tier, engagement_segment,
          readiness_band, confidence_score, primary_skills, years_of_experience,
          classified_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       ON CONFLICT (candidate_id) DO UPDATE SET
         id = EXCLUDED.id, specialization = EXCLUDED.specialization,
         seniority_tier = EXCLUDED.seniority_tier,
         engagement_segment = EXCLUDED.engagement_segment,
         readiness_band = EXCLUDED.readiness_band,
         confidence_score = EXCLUDED.confidence_score,
         primary_skills = EXCLUDED.primary_skills,
         years_of_experience = EXCLUDED.years_of_experience,
         classified_at = EXCLUDED.classified_at, updated_at = EXCLUDED.updated_at`,
      [
        s.id.slice(ID_PREFIX.length),
        profileId,
        s.specialization,
        s.seniorityTier,
        s.engagementSegment,
        s.readinessBand,
        s.confidenceScore,
        JSON.stringify(s.primarySkills),
        s.yearsOfExperience,
        s.classifiedAt,
        s.updatedAt,
      ]
    );
  }

  async eraseCandidate(profileId: string): Promise<void> {
    await this.pool.query('DELETE FROM public.candidate_segmentations WHERE candidate_id = $1', [
      profileId,
    ]);
  }
}
