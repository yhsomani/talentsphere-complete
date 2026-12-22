import React from 'react';
import { colors, spacing, radius } from '@talentsphere/ui';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { Card, CardHeader, CardTitle, CardContent, LockIcon } from '../components/ui/index.js';

// Privacy/security inbox ownership must be verified by the deployer. A
// fictional address or unsupported response-time promise is not a contact.
const configuredEmail = (value: string | undefined): string | null => {
  const email = value?.trim() ?? '';
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
};

export const PrivacyPage: React.FC = () => {
  const privacyEmail = configuredEmail(import.meta.env.VITE_PRIVACY_EMAIL);
  const securityEmail = configuredEmail(import.meta.env.VITE_SECURITY_EMAIL);
  usePageMeta(
    'Privacy Policy',
    'What TalentSphere collects, why, who can see it, and how to remove it.'
  );

  return (
    <div style={{ maxWidth: '68ch', margin: '0 auto', paddingBottom: spacing['2xl'] }}>
      {/* Header */}
      <div style={{ marginBottom: spacing.xl }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: spacing.sm,
            marginBottom: spacing.sm,
          }}
        >
          <span style={{ fontSize: '0.8125rem', color: colors.neutral[600] }}>
            Draft dated December 22, 2026
          </span>
        </div>
        <div
          role="note"
          data-testid="legal-draft-notice"
          style={{
            backgroundColor: colors.semantic.warningSurface,
            color: colors.semantic.warningText,
            border: `1px solid ${colors.semantic.warning}`,
            borderRadius: radius.base,
            padding: `${spacing.sm} ${spacing.md}`,
            fontSize: '0.875rem',
            marginBottom: spacing.md,
          }}
        >
          This policy is a draft that has not been reviewed by a lawyer. It describes what the
          product does today.
        </div>
        <h1
          style={{
            fontSize: '2.25rem',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: colors.neutral[900],
            lineHeight: 1.2,
            marginBottom: spacing.sm,
          }}
        >
          TalentSphere Privacy Policy
        </h1>
        <p style={{ fontSize: '1.0625rem', color: colors.neutral[600], lineHeight: 1.6 }}>
          What we collect, why, who can see it, and how to remove it.
        </p>
      </div>

      {/* Quick Summary Card */}
      <Card style={{ marginBottom: spacing.xl, borderLeft: `4px solid ${colors.primary[600]}` }}>
        <CardHeader>
          <div style={{ display: 'flex', alignItems: 'center', gap: spacing.xs }}>
            <LockIcon size={16} />
            <CardTitle style={{ fontSize: '1rem', fontWeight: 700 }}>Privacy at a Glance</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <ul
            style={{
              margin: 0,
              paddingLeft: spacing.lg,
              fontSize: '0.875rem',
              color: colors.neutral[700],
              lineHeight: 1.7,
            }}
          >
            <li>
              <strong>You own your evidence:</strong> Your work history and code artifacts belong
              exclusively to you. We never sell candidate data to third-party data brokers.
            </li>
            <li>
              <strong>Pay figures come from groups:</strong> a figure built from people&rsquo;s pay
              reports, for a role or a company, is shown only when at least 10 different people have
              reported. We add no random noise to the figures, so a group limit lowers the risk of
              recognizing someone but does not remove it.
            </li>
            <li>
              <strong>AI training:</strong> your source code and challenge submissions are never
              used to train public or third-party AI models without your explicit consent.
            </li>
            <li>
              <strong>Your work email stays private:</strong> recruiters see that a role was
              confirmed by email, never the address itself. Verification codes and referee links are
              stored only as one-way hashes.
            </li>
            <li>
              <strong>Deleting your account:</strong> you can delete your account from your Profile
              at any time. It takes effect immediately and cannot be undone. Your name, work
              history, references and evidence are removed and open applications are withdrawn.
            </li>
            <li>
              <strong>Profile views:</strong> we do not keep a record you can see of who looked at
              your profile.
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Policy Sections */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.xl }}>
        <section>
          <h2
            style={{
              fontSize: '1.25rem',
              fontWeight: 700,
              color: colors.neutral[900],
              marginBottom: spacing.xs,
            }}
          >
            1. Information We Collect and Verify
          </h2>
          <p
            style={{
              fontSize: '0.9375rem',
              color: colors.neutral[700],
              lineHeight: 1.6,
              marginBottom: spacing.sm,
            }}
          >
            TalentSphere helps people show evidence of their work to employers. To do that, we
            process:
          </p>
          <div
            style={{
              backgroundColor: colors.surface.raised,
              border: `1px solid ${colors.neutral[200]}`,
              borderRadius: radius.base,
              overflow: 'hidden',
            }}
          >
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '0.875rem',
                textAlign: 'left',
              }}
            >
              <thead>
                <tr
                  style={{
                    backgroundColor: colors.neutral[50],
                    borderBottom: `1px solid ${colors.neutral[200]}`,
                  }}
                >
                  <th
                    style={{
                      padding: `${spacing.sm} ${spacing.md}`,
                      fontWeight: 600,
                      color: colors.neutral[800],
                    }}
                  >
                    Category
                  </th>
                  <th
                    style={{
                      padding: `${spacing.sm} ${spacing.md}`,
                      fontWeight: 600,
                      color: colors.neutral[800],
                    }}
                  >
                    Data Elements
                  </th>
                  <th
                    style={{
                      padding: `${spacing.sm} ${spacing.md}`,
                      fontWeight: 600,
                      color: colors.neutral[800],
                    }}
                  >
                    Legal Basis (GDPR Art. 6)
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: `1px solid ${colors.neutral[200]}` }}>
                  <td style={{ padding: `${spacing.sm} ${spacing.md}`, fontWeight: 600 }}>
                    Identity & Account
                  </td>
                  <td
                    style={{ padding: `${spacing.sm} ${spacing.md}`, color: colors.neutral[600] }}
                  >
                    Full name, email address, password (stored only as a hash) and sign-in sessions.
                  </td>
                  <td
                    style={{ padding: `${spacing.sm} ${spacing.md}`, color: colors.neutral[600] }}
                  >
                    Contractual necessity
                  </td>
                </tr>
                <tr style={{ borderBottom: `1px solid ${colors.neutral[200]}` }}>
                  <td style={{ padding: `${spacing.sm} ${spacing.md}`, fontWeight: 600 }}>
                    Work History Evidence
                  </td>
                  <td
                    style={{ padding: `${spacing.sm} ${spacing.md}`, color: colors.neutral[600] }}
                  >
                    Company, title, dates, work email confirmations, the names, email addresses and
                    answers of your referees, and the links you add as evidence.
                  </td>
                  <td
                    style={{ padding: `${spacing.sm} ${spacing.md}`, color: colors.neutral[600] }}
                  >
                    Explicit consent & Contract
                  </td>
                </tr>
                <tr style={{ borderBottom: `1px solid ${colors.neutral[200]}` }}>
                  <td style={{ padding: `${spacing.sm} ${spacing.md}`, fontWeight: 600 }}>
                    Submitted Code
                  </td>
                  <td
                    style={{ padding: `${spacing.sm} ${spacing.md}`, color: colors.neutral[600] }}
                  >
                    The code you submit to a challenge. It is stored but not run or scored today,
                    and sessions are not monitored.
                  </td>
                  <td
                    style={{ padding: `${spacing.sm} ${spacing.md}`, color: colors.neutral[600] }}
                  >
                    Consent
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: `${spacing.sm} ${spacing.md}`, fontWeight: 600 }}>
                    Security & Telemetry
                  </td>
                  <td
                    style={{ padding: `${spacing.sm} ${spacing.md}`, color: colors.neutral[600] }}
                  >
                    IP address in server logs and sign-in limits, and a record of account security
                    events such as password changes.
                  </td>
                  <td
                    style={{ padding: `${spacing.sm} ${spacing.md}`, color: colors.neutral[600] }}
                  >
                    Legitimate interest (Fraud prevention)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2
            style={{
              fontSize: '1.25rem',
              fontWeight: 700,
              color: colors.neutral[900],
              marginBottom: spacing.xs,
            }}
          >
            2. Evidence Verification & Reference Confirmation
          </h2>
          <p style={{ fontSize: '0.9375rem', color: colors.neutral[700], lineHeight: 1.6 }}>
            To confirm a role by work email, we send a code to the address you give. Personal and
            disposable email addresses are refused for this. When you ask for a reference, we send a
            private link to the email address you give for the referee. We do not check that this
            address belongs to the employer, so a reference shows what the referee said, not who
            employs them.
          </p>
        </section>

        <section>
          <h2
            style={{
              fontSize: '1.25rem',
              fontWeight: 700,
              color: colors.neutral[900],
              marginBottom: spacing.xs,
            }}
          >
            3. Who Can See Your Data
          </h2>
          <p
            style={{
              fontSize: '0.9375rem',
              color: colors.neutral[700],
              lineHeight: 1.6,
              marginBottom: spacing.sm,
            }}
          >
            Our servers check who is asking before they return your data:
          </p>
          <ul
            style={{
              margin: 0,
              paddingLeft: spacing.lg,
              fontSize: '0.875rem',
              color: colors.neutral[700],
              lineHeight: 1.7,
            }}
          >
            <li>
              <strong>Your profile setting decides:</strong> you choose whether your profile is open
              to anyone, to your connections, to people hiring on TalentSphere, or only to you. Your
              evidence and work history follow the same setting. If you choose anyone, they can be
              seen without signing in.
            </li>
            <li>
              <strong>Employers you apply to:</strong> the hiring team for a job you apply to can
              see your profile, your work history and the evidence you attach, whatever your profile
              setting is.
            </li>
            <li>
              <strong>Verification links:</strong> anyone who has the link to a certificate or an
              evidence proof can see its title and status, but not your name.
            </li>
            <li>
              <strong>Our staff:</strong> administrators and moderators can see profiles for safety
              and support.
            </li>
          </ul>
        </section>

        <section>
          <h2
            style={{
              fontSize: '1.25rem',
              fontWeight: 700,
              color: colors.neutral[900],
              marginBottom: spacing.xs,
            }}
          >
            4. Your Rights Under GDPR & CCPA
          </h2>
          <p
            style={{
              fontSize: '0.9375rem',
              color: colors.neutral[700],
              lineHeight: 1.6,
              marginBottom: spacing.sm,
            }}
          >
            Depending on your jurisdiction, you have the following rights:
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))',
              gap: spacing.md,
            }}
          >
            <div
              style={{
                backgroundColor: colors.surface.raised,
                padding: spacing.md,
                borderRadius: radius.base,
                border: `1px solid ${colors.neutral[200]}`,
              }}
            >
              <div
                style={{
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  color: colors.neutral[900],
                  marginBottom: spacing.xs,
                }}
              >
                Right of Access & Portability
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.8125rem',
                  color: colors.neutral[600],
                  lineHeight: 1.5,
                }}
              >
                Use &ldquo;Download my data&rdquo; on your Profile to get a copy of your account
                data as a JSON file.
              </p>
            </div>
            <div
              style={{
                backgroundColor: colors.surface.raised,
                padding: spacing.md,
                borderRadius: radius.base,
                border: `1px solid ${colors.neutral[200]}`,
              }}
            >
              <div
                style={{
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  color: colors.neutral[900],
                  marginBottom: spacing.xs,
                }}
              >
                Right to Erasure (Article 17)
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.8125rem',
                  color: colors.neutral[600],
                  lineHeight: 1.5,
                }}
              >
                Delete your account from your Profile. We keep some records after that, linked to an
                account number instead of your name: a minimal record of past applications for the
                employer, organization memberships, certificates, courses you created, safety
                reports, notification settings, skill freshness dates, and security and deletion
                records.
              </p>
            </div>
            <div
              style={{
                backgroundColor: colors.surface.raised,
                padding: spacing.md,
                borderRadius: radius.base,
                border: `1px solid ${colors.neutral[200]}`,
              }}
            >
              <div
                style={{
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  color: colors.neutral[900],
                  marginBottom: spacing.xs,
                }}
              >
                Right to Rectification
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.8125rem',
                  color: colors.neutral[600],
                  lineHeight: 1.5,
                }}
              >
                Edit your profile, and remove or add work history records and ask for references
                again.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2
            style={{
              fontSize: '1.25rem',
              fontWeight: 700,
              color: colors.neutral[900],
              marginBottom: spacing.xs,
            }}
          >
            5. Data Protection Officer (DPO) & Contact
          </h2>
          <p style={{ fontSize: '0.9375rem', color: colors.neutral[700], lineHeight: 1.6 }}>
            Privacy and security inquiries require a verified, actively monitored contact channel.
          </p>
          <div
            style={{
              backgroundColor: colors.neutral[100],
              padding: spacing.md,
              borderRadius: radius.base,
              fontSize: '0.875rem',
              color: colors.neutral[800],
            }}
          >
            <strong>TalentSphere Privacy Operations</strong>
            {privacyEmail ? (
              <p>
                Privacy inquiries:{' '}
                <a href={`mailto:${privacyEmail}`} style={{ color: colors.primary[700] }}>
                  {privacyEmail}
                </a>
              </p>
            ) : (
              <p data-testid="privacy-contact-unconfigured">
                A verified privacy contact has not been configured. This draft is not ready for a
                public release.
              </p>
            )}
            {securityEmail && (
              <p>
                Security incident reports:{' '}
                <a href={`mailto:${securityEmail}`} style={{ color: colors.primary[700] }}>
                  {securityEmail}
                </a>
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
