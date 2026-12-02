/**
 * Update schemas must not apply defaults (GAP-235, zod 4). Zod 4 applies a
 * field's default inside `.partial()`, so a PATCH that left a field out used to
 * be able to reset it: a private portfolio project back to "public", a resume's
 * evidence links to none. An update keeps only the fields it was given.
 */
import { describe, expect, it } from 'vitest';
import {
  CreatePortfolioProjectInputSchema,
  CreateResumeInputSchema,
  UpdatePortfolioProjectInputSchema,
  UpdateResumeInputSchema,
} from '../../packages/contracts/src/index.js';

describe('Update schemas do not apply defaults', () => {
  it('keeps a resume update to the fields it names', () => {
    expect(UpdateResumeInputSchema.parse({ title: 'New title' })).toEqual({ title: 'New title' });
    expect(UpdateResumeInputSchema.parse({})).toEqual({});
  });

  it('keeps a portfolio project update to the fields it names', () => {
    expect(UpdatePortfolioProjectInputSchema.parse({ title: 'New title' })).toEqual({
      title: 'New title',
    });
    expect(UpdatePortfolioProjectInputSchema.parse({})).toEqual({});
  });

  it('still validates the fields an update does name', () => {
    expect(UpdateResumeInputSchema.safeParse({ template: 'not-a-template' }).success).toBe(false);
    expect(UpdateResumeInputSchema.safeParse({ evidenceIds: ['not-an-id'] }).success).toBe(false);
    expect(UpdatePortfolioProjectInputSchema.safeParse({ visibility: 'everyone' }).success).toBe(
      false
    );
    expect(UpdatePortfolioProjectInputSchema.safeParse({ title: 'x' }).success).toBe(false);
  });

  it('keeps the defaults on create', () => {
    const resume = CreateResumeInputSchema.parse({});
    expect(resume).toMatchObject({ template: 'modern', isPrimary: false, evidenceIds: [] });
    const project = CreatePortfolioProjectInputSchema.parse({
      title: 'A project',
      description: 'A description that is long enough.',
    });
    expect(project).toMatchObject({ visibility: 'public', featured: false, skillIds: [] });
  });

  it('accepts ids that are not RFC 4122 versions, as zod 3 did', () => {
    // The app's own fallback ids look like this; zod 4's strict uuid() would refuse them.
    const id = '00000000-0000-0000-0000-000000000001';
    expect(UpdateResumeInputSchema.parse({ evidenceIds: [id] })).toEqual({ evidenceIds: [id] });
  });
});
