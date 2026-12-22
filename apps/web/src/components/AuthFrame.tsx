import React from 'react';
import { ExampleRecord } from './ExampleRecord.js';

/** Sign-in and sign-up: the form, and on a wide screen what the account is for. */
export const AuthFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="auth">
    <div className="auth__form">{children}</div>
    <aside className="auth__aside" aria-label="What TalentSphere does">
      <div>
        <p className="auth__say">A career anyone can check.</p>
        <p>The more people confirm a role, the taller it stands. This is an example.</p>
      </div>
      <ExampleRecord score={70} />
    </aside>
  </div>
);
