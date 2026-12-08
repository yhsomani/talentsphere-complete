import type pg from 'pg';
import type { SalaryReport } from '@talentsphere/domain';

/**
 * Salary reports (F-86, BR-177..BR-183; migration 00023; CF-43). The API keeps
 * reports in Maps as a read model; this store is the write-through source of
 * truth the Maps are rebuilt from at boot. Users are anonymised on erasure
 * rather than deleted, so a user's reports are removed here by user id.
 */
export interface SalaryStore {
  loadAll(): Promise<SalaryReport[]>;
  /** Inserts a report, or updates its status (withdrawal) when it exists. */
  saveReport(report: SalaryReport): Promise<void>;
  eraseUser(userId: string): Promise<void>;
}

/** Memory mode keeps nothing across restarts; the Maps in the routes are the data. */
export class MemorySalaryStore implements SalaryStore {
  async loadAll(): Promise<SalaryReport[]> {
    return [];
  }
  async saveReport(): Promise<void> {}
  async eraseUser(): Promise<void> {}
}

type Row = Record<string, any>;

const iso = (d: Date | string) => new Date(d).toISOString();

export class PgSalaryStore implements SalaryStore {
  constructor(private readonly pool: pg.Pool) {}

  async loadAll(): Promise<SalaryReport[]> {
    const { rows } = await this.pool.query<Row>(
      'SELECT * FROM public.salary_reports ORDER BY created_at, id'
    );
    return rows.map((r): SalaryReport => ({
      id: r.id,
      userId: r.user_id,
      jobTitle: r.job_title,
      standardizedRole: r.standardized_role,
      seniorityLevel: r.seniority_level,
      location: r.location,
      countryCode: r.country_code,
      workMode: r.work_mode ?? undefined,
      currency: r.currency,
      baseSalaryMinor: Number(r.base_salary_minor),
      bonusMinor: Number(r.bonus_minor),
      equityAnnualMinor: Number(r.equity_annual_minor),
      yearsOfExperience: Number(r.years_of_experience),
      companyName: r.company_name ?? undefined,
      companySize: r.company_size ?? undefined,
      industry: r.industry ?? undefined,
      verificationType: r.verification_type,
      verificationWeight: Number(r.verification_weight),
      status: r.status,
      createdAt: iso(r.created_at),
      updatedAt: iso(r.updated_at),
    }));
  }

  async saveReport(r: SalaryReport): Promise<void> {
    await this.pool.query(
      `INSERT INTO public.salary_reports
         (id, user_id, job_title, standardized_role, seniority_level, location, country_code,
          work_mode, currency, base_salary_minor, bonus_minor, equity_annual_minor,
          years_of_experience, company_name, company_size, industry, verification_type,
          verification_weight, status, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17,
               $18, $19, $20, $21)
       ON CONFLICT (id) DO UPDATE SET status = EXCLUDED.status, updated_at = EXCLUDED.updated_at`,
      [
        r.id,
        r.userId,
        r.jobTitle,
        r.standardizedRole,
        r.seniorityLevel,
        r.location,
        r.countryCode,
        r.workMode ?? null,
        r.currency,
        r.baseSalaryMinor,
        r.bonusMinor,
        r.equityAnnualMinor,
        r.yearsOfExperience,
        r.companyName ?? null,
        r.companySize ?? null,
        r.industry ?? null,
        r.verificationType,
        r.verificationWeight,
        r.status,
        r.createdAt,
        r.updatedAt,
      ]
    );
  }

  async eraseUser(userId: string): Promise<void> {
    await this.pool.query('DELETE FROM public.salary_reports WHERE user_id = $1', [userId]);
  }
}
