import React from 'react';
import { initials } from '../../lib/format.js';

/**
 * Initials in a circle (a person) or a rounded square (a company). There are no
 * photos to show, and the name always stands beside it, so it is not read out.
 * The letters are drawn by CSS: the text of a row stays the record itself.
 */
export const Avatar: React.FC<{ name?: string | null; square?: boolean }> = ({ name, square }) => (
  <span
    className={`avatar${square ? ' avatar--square' : ''}`}
    data-initials={initials(name)}
    aria-hidden="true"
  />
);
