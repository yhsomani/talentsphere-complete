import React from 'react';

type IconType = React.FC<{ size?: number }>;

/** Small facts about a record, each with the icon that says what kind of fact it is. */
export const Meta: React.FC<{
  items: ReadonlyArray<{ icon: IconType; text: React.ReactNode } | null | false | undefined | ''>;
}> = ({ items }) => (
  <p className="meta">
    {items.map(
      (item, i) =>
        item &&
        item.text && (
          <span key={i}>
            <item.icon size={14} />
            {item.text}
            <span className="sr-only">. </span>
          </span>
        )
    )}
  </p>
);
