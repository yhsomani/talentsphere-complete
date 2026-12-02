import type pg from 'pg';
import { DomainError, type SkillRelationship } from '@talentsphere/domain';

/**
 * The skill graph platform admins curate (F-84, BR-141..BR-147, migration
 * 00002; GAP-040, ADR-040). Profile shows each listed skill's related skills
 * from it. The API keeps the list in memory for graph traversal; this store
 * is the write-through source it is rebuilt from at boot.
 */
export interface SkillRelationshipStore {
  loadAll(): Promise<SkillRelationship[]>;
  insert(relationship: SkillRelationship): Promise<void>;
}

/** Memory mode keeps nothing across restarts; the list in server.ts is the data. */
export class MemorySkillRelationshipStore implements SkillRelationshipStore {
  async loadAll(): Promise<SkillRelationship[]> {
    return [];
  }
  async insert(): Promise<void> {}
}

interface Row {
  id: string;
  source_skill_id: string;
  target_skill_id: string;
  relationship_type: SkillRelationship['relationshipType'];
  weight: string;
  created_at: Date;
}

export class PgSkillRelationshipStore implements SkillRelationshipStore {
  constructor(private readonly pool: pg.Pool) {}

  async loadAll(): Promise<SkillRelationship[]> {
    const rows = await this.pool.query<Row>(
      'SELECT * FROM public.skill_relationships ORDER BY created_at, id'
    );
    return rows.rows.map((r) => ({
      id: r.id,
      sourceSkillId: r.source_skill_id,
      targetSkillId: r.target_skill_id,
      relationshipType: r.relationship_type,
      weight: Number(r.weight),
      createdAt: new Date(r.created_at).toISOString(),
    }));
  }

  async insert(r: SkillRelationship): Promise<void> {
    // The domain check reads the in-memory list, so two identical requests at
    // once can both pass it; the table's unique key then decides, as a 409.
    try {
      await this.pool.query(
        `INSERT INTO public.skill_relationships
         (id, source_skill_id, target_skill_id, relationship_type, weight, created_at)
       VALUES ($1, $2, $3, $4, $5, $6)`,
        [r.id, r.sourceSkillId, r.targetSkillId, r.relationshipType, r.weight, r.createdAt]
      );
    } catch (error) {
      if ((error as { code?: string }).code === '23505') {
        throw new DomainError('CONFLICT', 'These two skills already have this relationship.');
      }
      throw error;
    }
  }
}
