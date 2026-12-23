/**
 * The record that an account was erased, kept in object storage because a
 * restored database backup does not know about it (GAP-304). It holds the
 * account id, as the object's name, and the time; nothing else about the person.
 */
import type { ObjectStore } from './object-store.js';

const PREFIX = 'erased-accounts/';

export function recordErasedAccount(
  store: ObjectStore,
  userId: string,
  erasedAt: string
): Promise<void> {
  return store.put(
    `${PREFIX}${userId}`,
    Buffer.from(JSON.stringify({ erasedAt })),
    'application/json'
  );
}

/** The ids of every account that has a record. */
export async function listErasedAccounts(store: ObjectStore): Promise<string[]> {
  return (await store.list(PREFIX)).map((key) => key.slice(PREFIX.length));
}
