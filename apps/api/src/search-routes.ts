/**
 * Multi-entity search, autocomplete, command palette and search history
 * (F-20, F-34, F-32). Moved out of server.ts with no behaviour change
 * (ADR-022, plan TS-12). searchHistoryByUserId stays owned by server.ts
 * because account erasure clears it; the entity Maps are read-only here.
 */
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  canViewPortfolioProject,
  canViewProfile,
  createSearchHistoryRecord,
  filterCommandsByQuery,
  generateAutocompleteSuggestions,
  getAvailableCommands,
  rankSearchResults,
  scoreSearchMatch,
  type AuthPayload,
  type Challenge,
  type CommandItem,
  type Course,
  type Job,
  type PortfolioProject,
  type Profile,
  type SearchHistoryItem,
  type SearchResultItem,
  type Skill,
} from '@talentsphere/domain';
import {
  AutocompleteQueryInputSchema,
  ClearSearchHistoryInputSchema,
  SearchQueryInputSchema,
} from '@talentsphere/contracts';
import type { StoredOrganization } from './storage/index.js';

export interface SearchRouteDeps {
  extractUser(req: FastifyRequest): AuthPayload;
  hasHiringMembership(userId: string | undefined): boolean;
  maybeExtractUser(req: FastifyRequest): AuthPayload | null;
  dispatchJob(event: {
    type: string;
    payload: Record<string, unknown>;
    enqueuedAt?: string;
  }): Promise<void>;
  viewerIsConnected(viewerId: string | undefined, profile: { userId: string }): boolean;
  /** Whether search history is kept (parked FEATURE_SEARCH_HISTORY, GAP-040). */
  recordsSearchHistory(): Promise<boolean>;
  searchHistoryByUserId: Map<string, SearchHistoryItem[]>;
  jobsById: ReadonlyMap<string, Job>;
  skillsById: ReadonlyMap<string, Skill>;
  coursesById: ReadonlyMap<string, Course>;
  challengesById: ReadonlyMap<string, Challenge>;
  profilesById: ReadonlyMap<string, Profile>;
  organizationsById: ReadonlyMap<string, StoredOrganization>;
  portfolioProjectsById: ReadonlyMap<string, PortfolioProject>;
}

export function registerSearchRoutes(app: FastifyInstance, deps: SearchRouteDeps): void {
  const {
    extractUser,
    hasHiringMembership,
    maybeExtractUser,
    dispatchJob,
    viewerIsConnected,
    recordsSearchHistory,
    searchHistoryByUserId,
    jobsById,
    skillsById,
    coursesById,
    challengesById,
    profilesById,
    organizationsById,
    portfolioProjectsById,
  } = deps;

  // 1. Unified Multi-Entity Search
  app.get('/api/v1/search', async (req: FastifyRequest, reply: FastifyReply) => {
    const input = SearchQueryInputSchema.parse(req.query);
    const session = maybeExtractUser(req);
    const viewerId = session?.userId;
    const viewerRoles = session?.roles || [];

    const query = input.query.trim();
    const type = input.type;
    const limit = input.limit;

    const matchedResults: SearchResultItem[] = [];
    const categories: Record<string, number> = {
      jobs: 0,
      skills: 0,
      courses: 0,
      challenges: 0,
      profiles: 0,
      commands: 0,
      companies: 0,
      projects: 0,
    };

    // 1a. Jobs Search
    if (type === 'all' || type === 'jobs') {
      for (const job of jobsById.values()) {
        if (job.status !== 'published') continue;
        const titleScore = scoreSearchMatch(job.title, query);
        const locScore = scoreSearchMatch(job.location, query);
        const descScore = scoreSearchMatch(job.description, query);
        const maxScore = Math.max(titleScore, locScore, descScore);

        if (maxScore > 0) {
          categories.jobs++;
          matchedResults.push({
            id: job.id,
            type: 'job',
            title: job.title,
            subtitle: job.location || 'Remote',
            url: `/jobs/${job.id}`,
            badge: job.status,
            score: maxScore,
          });
        }
      }
    }

    // 1b. Skills Search
    if (type === 'all' || type === 'skills') {
      for (const skill of skillsById.values()) {
        const nameScore = scoreSearchMatch(skill.name, query);
        const catScore = scoreSearchMatch(skill.category, query);
        const maxScore = Math.max(nameScore, catScore);

        if (maxScore > 0) {
          categories.skills++;
          matchedResults.push({
            id: skill.id,
            type: 'skill',
            title: skill.name,
            subtitle: skill.category,
            url: `/skills/${skill.slug}`,
            badge: 'Skill',
            score: maxScore,
          });
        }
      }
    }

    // 1c. Courses Search
    if (type === 'all' || type === 'courses') {
      for (const course of coursesById.values()) {
        if (course.status !== 'published') continue;
        const titleScore = scoreSearchMatch(course.title, query);
        const descScore = scoreSearchMatch(course.description, query);
        const levelScore = scoreSearchMatch(course.level, query);
        const maxScore = Math.max(titleScore, descScore, levelScore);

        if (maxScore > 0) {
          categories.courses++;
          matchedResults.push({
            id: course.id,
            type: 'course',
            title: course.title,
            subtitle: `${course.level} • ${course.estimatedDurationMinutes} mins`,
            url: `/courses/${course.id}`,
            badge: `${course.xpReward} XP`,
            score: maxScore,
          });
        }
      }
    }

    // 1d. Coding Challenges Search
    if (type === 'all' || type === 'challenges') {
      for (const challenge of challengesById.values()) {
        const titleScore = scoreSearchMatch(challenge.title, query);
        const catScore = scoreSearchMatch(challenge.category, query);
        const diffScore = scoreSearchMatch(challenge.difficulty, query);
        const maxScore = Math.max(titleScore, catScore, diffScore);

        if (maxScore > 0) {
          categories.challenges++;
          matchedResults.push({
            id: challenge.id,
            type: 'challenge',
            title: challenge.title,
            subtitle: `${challenge.difficulty} • ${challenge.category}`,
            url: `/arena/challenges/${challenge.id}`,
            badge: challenge.difficulty,
            score: maxScore,
          });
        }
      }
    }

    // 1e. Profiles Search (Strict Privacy Enforced via canViewProfile)
    if (type === 'all' || type === 'profiles') {
      for (const profile of profilesById.values()) {
        // Enforce privacy rule: skip if viewer cannot view profile
        if (
          !canViewProfile(profile, viewerId, viewerRoles, {
            isConnected: viewerIsConnected(viewerId, profile),
            hasHiringMembership: hasHiringMembership(viewerId),
          })
        ) {
          continue;
        }

        const nameScore = scoreSearchMatch(profile.fullName, query);
        const headScore = scoreSearchMatch(profile.headline || '', query);
        const maxScore = Math.max(nameScore, headScore);

        if (maxScore > 0) {
          categories.profiles++;
          matchedResults.push({
            id: profile.id,
            type: 'profile',
            title: profile.fullName,
            subtitle: profile.headline || 'TalentSphere Member',
            url: `/profile/${profile.userId}`,
            badge: profile.privacy,
            score: maxScore,
          });
        }
      }
    }

    // 1f. Companies Search (F-147)
    if (type === 'all' || type === 'companies') {
      for (const org of organizationsById.values()) {
        const nameScore = scoreSearchMatch(org.name, query);
        if (nameScore > 0) {
          categories.companies++;
          matchedResults.push({
            id: org.id,
            type: 'company',
            title: org.name,
            subtitle: org.website || 'Organization',
            url: `/organizations/${org.id}`,
            badge: 'Company',
            score: nameScore,
          });
        }
      }
    }

    // 1g. Portfolio Projects Search (F-147)
    if (type === 'all' || type === 'projects') {
      for (const proj of portfolioProjectsById.values()) {
        // The same visibility rule as a direct read of the project (GAP-218).
        if (
          !canViewPortfolioProject(proj, {
            userId: viewerId,
            roles: viewerRoles,
            isConnected: viewerIsConnected(viewerId, { userId: proj.userId }),
            hasHiringMembership: hasHiringMembership(viewerId),
          })
        ) {
          continue;
        }
        const titleScore = scoreSearchMatch(proj.title, query);
        const descScore = scoreSearchMatch(proj.description, query);
        const maxScore = Math.max(titleScore, descScore);
        if (maxScore > 0) {
          categories.projects++;
          matchedResults.push({
            id: proj.id,
            type: 'project',
            title: proj.title,
            subtitle: proj.projectUrl || 'Portfolio Project',
            url: `/portfolio/projects/${proj.id}`,
            badge: proj.visibility,
            score: maxScore,
          });
        }
      }
    }

    // 1h. Command Palette Search
    const availableCommands = getAvailableCommands(viewerRoles);
    let matchedCommands: CommandItem[] = [];
    if (type === 'all' || type === 'commands') {
      matchedCommands = filterCommandsByQuery(availableCommands, query);
      categories.commands = matchedCommands.length;
    }

    // Multi-faceted filtering
    let filteredResults = matchedResults;
    if (input.location) {
      const locQ = input.location.toLowerCase();
      filteredResults = filteredResults.filter(
        (r) =>
          r.subtitle?.toLowerCase().includes(locQ) ||
          r.metadata?.location?.toString().toLowerCase().includes(locQ)
      );
    }
    if (input.level) {
      const lvlQ = input.level.toLowerCase();
      filteredResults = filteredResults.filter((r) => r.subtitle?.toLowerCase().includes(lvlQ));
    }
    if (input.minScore !== undefined) {
      filteredResults = filteredResults.filter((r) => r.score >= input.minScore!);
    }

    // Rank and slice results
    const rankedResults = rankSearchResults(filteredResults);
    const slicedResults = rankedResults.slice(0, limit);

    // Save search history for authenticated users, only where the history
    // feature is on: while it is parked nobody can read it back (GAP-040).
    if (session && (await recordsSearchHistory())) {
      const historyRecord = createSearchHistoryRecord(
        session.userId,
        query,
        type,
        slicedResults.length
      );
      const userHistory = searchHistoryByUserId.get(session.userId) || [];
      userHistory.unshift(historyRecord);
      searchHistoryByUserId.set(session.userId, userHistory);
    }

    // Neither the words nor the person: a job is stored for days, and a search
    // can name someone. Search history is a feature of its own (GAP-040).
    await dispatchJob({
      type: 'search.queried',
      payload: {
        entityType: type,
        resultCount: slicedResults.length,
      },
      enqueuedAt: new Date().toISOString(),
    });

    return reply.status(200).send({
      query,
      type,
      totalResults: rankedResults.length,
      results: slicedResults,
      commands: matchedCommands.slice(0, limit),
      categories,
    });
  });

  // 1b. Search Autocomplete (F-147)
  app.get('/api/v1/search/autocomplete', async (req: FastifyRequest, reply: FastifyReply) => {
    const input = AutocompleteQueryInputSchema.parse(req.query);
    const session = maybeExtractUser(req);
    const viewerId = session?.userId;
    const viewerRoles = session?.roles || [];

    const query = input.query.trim();
    const candidateItems: SearchResultItem[] = [];

    // Collect published jobs
    for (const job of jobsById.values()) {
      if (job.status === 'published') {
        candidateItems.push({
          id: job.id,
          type: 'job',
          title: job.title,
          url: `/jobs/${job.id}`,
          score: 0,
        });
      }
    }

    // Collect skills
    for (const skill of skillsById.values()) {
      candidateItems.push({
        id: skill.id,
        type: 'skill',
        title: skill.name,
        url: `/skills/${skill.slug}`,
        score: 0,
      });
    }

    // Collect published courses
    for (const course of coursesById.values()) {
      if (course.status === 'published') {
        candidateItems.push({
          id: course.id,
          type: 'course',
          title: course.title,
          url: `/courses/${course.id}`,
          score: 0,
        });
      }
    }

    // Collect companies
    for (const org of organizationsById.values()) {
      candidateItems.push({
        id: org.id,
        type: 'company',
        title: org.name,
        url: `/organizations/${org.id}`,
        score: 0,
      });
    }

    // Collect public profiles
    for (const profile of profilesById.values()) {
      if (
        canViewProfile(profile, viewerId, viewerRoles, {
          isConnected: viewerIsConnected(viewerId, profile),
          hasHiringMembership: hasHiringMembership(viewerId),
        })
      ) {
        candidateItems.push({
          id: profile.id,
          type: 'profile',
          title: profile.fullName,
          url: `/profile/${profile.userId}`,
          score: 0,
        });
      }
    }

    const suggestions = generateAutocompleteSuggestions(query, candidateItems, input.limit);
    return reply.status(200).send({
      query,
      suggestions,
    });
  });

  // 2. Get Available Commands (Command Palette ⌘K)
  app.get('/api/v1/search/commands', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = maybeExtractUser(req);
    const commands = getAvailableCommands(session?.roles || []);
    return reply.status(200).send({
      commands,
      total: commands.length,
    });
  });

  // 3. Get User Search History
  app.get('/api/v1/search/history', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const history = searchHistoryByUserId.get(session.userId) || [];
    return reply.status(200).send({
      history,
      total: history.length,
    });
  });

  // 4. Clear User Search History
  app.delete('/api/v1/search/history', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const input = ClearSearchHistoryInputSchema.parse(req.body || {});

    if (input.olderThanDays !== undefined && input.olderThanDays > 0) {
      const cutoff = new Date(Date.now() - input.olderThanDays * 86400000).toISOString();
      const current = searchHistoryByUserId.get(session.userId) || [];
      const retained = current.filter((h) => h.createdAt >= cutoff);
      searchHistoryByUserId.set(session.userId, retained);
    } else {
      searchHistoryByUserId.set(session.userId, []);
    }

    return reply.status(200).send({
      message: 'Search history cleared successfully.',
    });
  });
}
