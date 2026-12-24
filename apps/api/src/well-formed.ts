/**
 * Replaces half of a broken character (a lone surrogate, such as a cut emoji)
 * by U+FFFD in a parsed JSON body. PostgreSQL's driver stores it that way or
 * refuses it, so without this the API showed something else than it kept
 * (GAP-340). A loop, not recursion: a deeply nested body must not end the stack.
 */
export function repairText(body: unknown): void {
  const pending: unknown[] = [body];
  while (pending.length > 0) {
    const node = pending.pop();
    if (node === null || typeof node !== 'object' || ArrayBuffer.isView(node)) continue;
    const record = node as Record<string, unknown>;
    for (const key of Object.keys(record)) {
      const value = record[key];
      const goodKey = repaired(key);
      if (goodKey !== key) delete record[key];
      if (typeof value === 'string') record[goodKey] = repaired(value);
      else {
        if (goodKey !== key) record[goodKey] = value;
        pending.push(value);
      }
    }
  }
}

const repaired = (text: string): string => text.replace(/\p{Surrogate}/gu, '\uFFFD');
