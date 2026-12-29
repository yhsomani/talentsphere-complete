import type pg from 'pg';
import { isUuid } from '@talentsphere/contracts';
import { DomainError, type JobTemplate } from '@talentsphere/domain';

/** Job templates (F-37). Organization-owned; callers authorize before writing. */
export interface JobTemplateStore {
  /** Templates of the given organizations, or of all of them when omitted. */
  list(orgIds?: string[]): Promise<JobTemplate[]>;
  get(id: string): Promise<JobTemplate | undefined>;
  add(template: JobTemplate): Promise<void>;
  /** Writes `next` only if the stored template is still the one that was read. */
  update(previous: JobTemplate, next: JobTemplate): Promise<void>;
}

const changedElsewhere = () =>
  new DomainError('CONFLICT', 'The job template changed while you were editing it. Reload it.');

export class MemoryJobTemplateStore implements JobTemplateStore {
  private readonly byId = new Map<string, JobTemplate>();

  async list(orgIds?: string[]): Promise<JobTemplate[]> {
    const all = [...this.byId.values()];
    return orgIds ? all.filter((t) => orgIds.includes(t.orgId)) : all;
  }

  async get(id: string): Promise<JobTemplate | undefined> {
    return this.byId.get(id);
  }

  async add(template: JobTemplate): Promise<void> {
    this.byId.set(template.id, template);
  }

  async update(previous: JobTemplate, next: JobTemplate): Promise<void> {
    if (this.byId.get(previous.id) !== previous) throw changedElsewhere();
    this.byId.set(next.id, next);
  }
}

interface TemplateRow {
  id: string;
  org_id: string;
  created_by: string | null;
  template_name: string;
  title: string;
  description: string;
  location: string;
  work_mode: JobTemplate['workMode'] | null;
  job_type: JobTemplate['jobType'] | null;
  required_skill_ids: string[];
  salary_min_minor: string | null;
  salary_max_minor: string | null;
  currency: string;
  department: string | null;
  screening_questions: NonNullable<JobTemplate['screeningQuestions']>;
  is_archived: boolean;
  created_at: Date;
  updated_at: Date;
}

function toTemplate(row: TemplateRow): JobTemplate {
  return {
    id: row.id,
    orgId: row.org_id,
    createdBy: row.created_by ?? '',
    templateName: row.template_name,
    title: row.title,
    description: row.description,
    location: row.location,
    workMode: row.work_mode ?? undefined,
    jobType: row.job_type ?? undefined,
    requiredSkillIds: row.required_skill_ids,
    salaryRange:
      row.salary_min_minor !== null && row.salary_max_minor !== null
        ? {
            minMinor: Number(row.salary_min_minor),
            maxMinor: Number(row.salary_max_minor),
            currency: row.currency,
          }
        : undefined,
    department: row.department ?? undefined,
    screeningQuestions: row.screening_questions,
    isArchived: row.is_archived,
    createdAt: new Date(row.created_at).toISOString(),
    updatedAt: new Date(row.updated_at).toISOString(),
  };
}

/** The columns an edit can change, in the order both statements bind them. */
function editable(t: JobTemplate): unknown[] {
  return [
    t.templateName,
    t.title,
    t.description,
    t.location,
    t.workMode ?? null,
    t.jobType ?? null,
    t.requiredSkillIds,
    t.salaryRange?.minMinor ?? null,
    t.salaryRange?.maxMinor ?? null,
    t.salaryRange?.currency ?? 'USD',
    t.department ?? null,
    JSON.stringify(t.screeningQuestions ?? []),
    t.isArchived,
    t.updatedAt,
  ];
}

export class PgJobTemplateStore implements JobTemplateStore {
  constructor(private readonly pool: pg.Pool) {}

  async list(orgIds?: string[]): Promise<JobTemplate[]> {
    // org_id is a uuid column: a malformed id matches nothing (GAP-045).
    const result = await this.pool.query<TemplateRow>(
      `SELECT * FROM public.job_templates
       WHERE $1::uuid[] IS NULL OR org_id = ANY($1::uuid[])
       ORDER BY created_at, id`,
      [orgIds?.filter((id) => isUuid(id)) ?? null]
    );
    return result.rows.map(toTemplate);
  }

  async get(id: string): Promise<JobTemplate | undefined> {
    if (!isUuid(id)) return undefined;
    const result = await this.pool.query<TemplateRow>(
      'SELECT * FROM public.job_templates WHERE id = $1',
      [id]
    );
    return result.rows[0] && toTemplate(result.rows[0]);
  }

  async add(t: JobTemplate): Promise<void> {
    await this.pool.query(
      `INSERT INTO public.job_templates (
         template_name, title, description, location, work_mode, job_type,
         required_skill_ids, salary_min_minor, salary_max_minor, currency,
         department, screening_questions, is_archived, updated_at,
         id, org_id, created_by, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18)`,
      [...editable(t), t.id, t.orgId, t.createdBy, t.createdAt]
    );
  }

  async update(previous: JobTemplate, next: JobTemplate): Promise<void> {
    const result = await this.pool.query(
      `UPDATE public.job_templates SET
         template_name = $1, title = $2, description = $3, location = $4,
         work_mode = $5, job_type = $6, required_skill_ids = $7,
         salary_min_minor = $8, salary_max_minor = $9, currency = $10,
         department = $11, screening_questions = $12, is_archived = $13, updated_at = $14
       WHERE id = $15 AND date_trunc('milliseconds', updated_at) = $16`,
      [...editable(next), previous.id, previous.updatedAt]
    );
    if (!result.rowCount) throw changedElsewhere();
  }
}
