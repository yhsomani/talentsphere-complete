import pg from 'pg';

/**
 * A database error without the values it quotes: what a person typed, or the
 * email address of a duplicate row. It leaves out `detail` and `where` always,
 * and the message of class 22 (`invalid input syntax for type uuid: "…"`).
 * The code, the constraint and the call stack still say what went wrong.
 */
function withoutValues(err: pg.DatabaseError): Error {
  const message = err.code?.startsWith('22') ? 'the database refused a value' : err.message;
  const safe = new Error(message);
  const frames = err.stack?.indexOf('\n    at ') ?? -1;
  safe.stack = `DatabaseError: ${message}${frames < 0 ? '' : err.stack!.slice(frames)}`;
  const { code, severity, schema, table, column, constraint, routine } = err;
  return Object.assign(safe, { code, severity, schema, table, column, constraint, routine });
}

/** pino `formatters.log`: runs before the `err` serializer. */
export function safeLogFields(fields: Record<string, unknown>): Record<string, unknown> {
  return fields.err instanceof pg.DatabaseError
    ? { ...fields, err: withoutValues(fields.err) }
    : fields;
}
