import type pg from 'pg';
import type { Resume, ResumeExport } from '@talentsphere/domain';

/**
 * Résumés and their exports (F-13, BR-26, migration 00009; tracker T-007,
 * ADR-038). Same shape as the portfolio store: the API keeps résumés in Maps
 * as a read model (application drafts, referrals, the data export and
 * erasure read them synchronously); this store is the write-through source of
 * truth the Maps are rebuilt from at boot. Writes go here first, then to the
 * Maps. Exports are append-only: deleting one only marks it `deleted`. Deleting
 * the résumé itself removes its exports too (GAP-309).
 */
export interface ResumeStore {
  /** Every résumé and every export, oldest first. */
  loadAll(): Promise<{ resumes: Resume[]; exports: ResumeExport[] }>;
  /** Inserts or replaces the résumé (only its owner's row is ever replaced). */
  save(resume: Resume): Promise<void>;
  /** Inserts a new export, or stores its soft delete. */
  saveExport(exported: ResumeExport): Promise<void>;
  /** Removes one résumé of the person; its exports cascade. A draft that used it keeps its text. */
  remove(resumeId: string, userId: string): Promise<void>;
  /** Removes every résumé of the person; their exports cascade. */
  eraseUser(userId: string): Promise<void>;
}

/** Memory mode keeps nothing across restarts; the Maps in server.ts are the data. */
export class MemoryResumeStore implements ResumeStore {
  async loadAll(): Promise<{ resumes: Resume[]; exports: ResumeExport[] }> {
    return { resumes: [], exports: [] };
  }
  async save(): Promise<void> {}
  async saveExport(): Promise<void> {}
  async remove(): Promise<void> {}
  async eraseUser(): Promise<void> {}
}

interface ResumeRow {
  id: string;
  user_id: string;
  title: string;
  template: Resume['template'];
  headline: string | null;
  summary: string | null;
  contact_email: string | null;
  contact_phone: string | null;
  location: string | null;
  website_url: string | null;
  experience: Resume['experience'];
  education: Resume['education'];
  skills: Resume['skills'];
  evidence_ids: string[];
  is_primary: boolean;
  created_at: Date;
  updated_at: Date;
}

interface ExportRow {
  id: string;
  resume_id: string;
  user_id: string;
  format: ResumeExport['format'];
  rendered_content: string;
  sha256_hash: string;
  status: ResumeExport['status'];
  deleted_at: Date | null;
  created_at: Date;
}

const iso = (d: Date) => new Date(d).toISOString();

export class PgResumeStore implements ResumeStore {
  constructor(private readonly pool: pg.Pool) {}

  async loadAll(): Promise<{ resumes: Resume[]; exports: ResumeExport[] }> {
    const [resumes, exports] = await Promise.all([
      this.pool.query<ResumeRow>('SELECT * FROM public.resumes ORDER BY created_at, id'),
      this.pool.query<ExportRow>('SELECT * FROM public.resume_exports ORDER BY created_at, id'),
    ]);
    return {
      resumes: resumes.rows.map((r) => ({
        id: r.id,
        userId: r.user_id,
        title: r.title,
        template: r.template,
        headline: r.headline ?? undefined,
        summary: r.summary ?? undefined,
        contactEmail: r.contact_email ?? undefined,
        contactPhone: r.contact_phone ?? undefined,
        location: r.location ?? undefined,
        websiteUrl: r.website_url ?? undefined,
        experience: r.experience,
        education: r.education,
        skills: r.skills,
        evidenceIds: r.evidence_ids,
        isPrimary: r.is_primary,
        createdAt: iso(r.created_at),
        updatedAt: iso(r.updated_at),
      })),
      exports: exports.rows.map((e) => ({
        id: e.id,
        resumeId: e.resume_id,
        userId: e.user_id,
        format: e.format,
        renderedContent: e.rendered_content,
        sha256Hash: e.sha256_hash,
        status: e.status,
        deletedAt: e.deleted_at ? iso(e.deleted_at) : undefined,
        createdAt: iso(e.created_at),
      })),
    };
  }

  async save(r: Resume): Promise<void> {
    await this.pool.query(
      `INSERT INTO public.resumes
         (id, user_id, title, template, headline, summary, contact_email, contact_phone,
          location, website_url, experience, education, skills, evidence_ids, is_primary,
          created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11::jsonb, $12::jsonb, $13::jsonb,
               $14::jsonb, $15, $16, $17)
       ON CONFLICT (id) DO UPDATE SET
         title = EXCLUDED.title, template = EXCLUDED.template, headline = EXCLUDED.headline,
         summary = EXCLUDED.summary, contact_email = EXCLUDED.contact_email,
         contact_phone = EXCLUDED.contact_phone, location = EXCLUDED.location,
         website_url = EXCLUDED.website_url, experience = EXCLUDED.experience,
         education = EXCLUDED.education, skills = EXCLUDED.skills,
         evidence_ids = EXCLUDED.evidence_ids, is_primary = EXCLUDED.is_primary,
         updated_at = EXCLUDED.updated_at
       WHERE resumes.user_id = EXCLUDED.user_id`,
      [
        r.id,
        r.userId,
        r.title,
        r.template,
        r.headline ?? null,
        r.summary ?? null,
        r.contactEmail ?? null,
        r.contactPhone ?? null,
        r.location ?? null,
        r.websiteUrl ?? null,
        JSON.stringify(r.experience),
        JSON.stringify(r.education),
        JSON.stringify(r.skills),
        JSON.stringify(r.evidenceIds),
        r.isPrimary,
        r.createdAt,
        r.updatedAt,
      ]
    );
  }

  async saveExport(e: ResumeExport): Promise<void> {
    // Content and hash never change after the insert (BR-26); only the
    // soft-delete fields do.
    await this.pool.query(
      `INSERT INTO public.resume_exports
         (id, resume_id, user_id, format, rendered_content, sha256_hash, status, deleted_at,
          created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       ON CONFLICT (id) DO UPDATE SET status = EXCLUDED.status, deleted_at = EXCLUDED.deleted_at
       WHERE resume_exports.user_id = EXCLUDED.user_id`,
      [
        e.id,
        e.resumeId,
        e.userId,
        e.format,
        e.renderedContent,
        e.sha256Hash,
        e.status,
        e.deletedAt ?? null,
        e.createdAt,
      ]
    );
  }

  async remove(resumeId: string, userId: string): Promise<void> {
    await this.pool.query('DELETE FROM public.resumes WHERE id = $1 AND user_id = $2', [
      resumeId,
      userId,
    ]);
  }

  async eraseUser(userId: string): Promise<void> {
    await this.pool.query('DELETE FROM public.resumes WHERE user_id = $1', [userId]);
  }
}
