import React from 'react';

/** The page's own file did not arrive: offline, or a newer version replaced it. */
export class PageLoadError extends Error {}

/** A page whose code is fetched when it is first shown. */
export function page<Name extends string>(
  load: () => Promise<Record<Name, React.ComponentType>>,
  name: Name
): React.LazyExoticComponent<React.ComponentType> {
  return React.lazy(() =>
    load().then(
      (module) => ({ default: module[name] }),
      (cause: unknown) => {
        throw new PageLoadError(`Could not load ${name}`, { cause });
      }
    )
  );
}
