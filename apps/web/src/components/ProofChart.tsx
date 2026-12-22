import React from 'react';
import { Link } from 'react-router-dom';
import { ButtonLink, Section } from './ui/index.js';

export interface ProvenRole {
  id: string;
  title: string;
  companyName: string;
  verificationScore: number;
}

/** How well each role is proven: the server's own score out of 100, best first. */
export const ProofChart: React.FC<{ roles: ProvenRole[] | undefined }> = ({ roles }) => {
  const shown = [...(roles ?? [])]
    .sort((a, b) => b.verificationScore - a.verificationScore)
    .slice(0, 4);
  return (
    <Section
      title="How well your work is proven"
      lead="Each role scores up to 100 as people confirm it."
      actions={
        shown.length > 0 ? (
          <Link to="/evidence" className="tap">
            Work history
          </Link>
        ) : undefined
      }
      className="proven"
    >
      {!roles ? (
        <p>Your work history could not be loaded.</p>
      ) : shown.length === 0 ? (
        <div className="stack">
          <p>
            Nothing to show yet. Add a role, then confirm it with your work email or a reference.
          </p>
          <ButtonLink to="/evidence" size="sm">
            Add work history
          </ButtonLink>
        </div>
      ) : (
        <ul className="bars" data-testid="proof-chart">
          {shown.map((role) => (
            <li key={role.id}>
              <span className="bars__name">
                <strong>{role.title}</strong>
                <span>{role.companyName}</span>
              </span>
              <span className="bars__value">
                {role.verificationScore}
                <span className="sr-only"> of 100</span>
              </span>
              <span className="bars__track" aria-hidden="true">
                <span
                  data-strength={
                    role.verificationScore >= 70
                      ? 'high'
                      : role.verificationScore >= 40
                        ? 'mid'
                        : 'low'
                  }
                  style={{ width: `${role.verificationScore}%` }}
                />
              </span>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
};
