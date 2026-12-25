import { PaginationQuerySchema } from '@talentsphere/contracts';

/** The asked page of a list, or the whole list when no page was asked for. */
export function pageOf<T>(items: T[], asked: { page?: number; limit?: number }): T[] {
  if (asked.page === undefined && asked.limit === undefined) return items;
  const { page, limit } = PaginationQuerySchema.parse(asked);
  return items.slice((page - 1) * limit, page * limit);
}
