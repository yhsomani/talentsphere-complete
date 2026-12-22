import React from 'react';
import { ExampleRecord } from './ExampleRecord.js';

/** Sign-in and sign-up: the form, and on a wide screen what the account is for. */
export const AuthFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="auth">
    <div className="auth__form">{children}</div>
    <aside className="auth__aside" aria-label="What TalentSphere does">
      <p className="auth__say">Work history that employers can check.</p>
      <ExampleRecord
        level="full"
        score="70"
        title="Backed by a manager"
        proof="A work email was confirmed, and a manager confirmed the title and the dates."
      />
    </aside>
  </div>
);
