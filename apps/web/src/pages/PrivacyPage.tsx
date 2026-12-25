// Registry: F-02.
import React from 'react';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { Notice, Page } from '../components/ui/index.js';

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
    <Page
      title="TalentSphere Privacy Policy"
      lead="What we collect, why, who can see it, and how to remove it."
      width="narrow"
    >
      <div className="legal">
        <Notice tone="warning" role="note" data-testid="legal-draft-notice">
          This policy is a draft that has not been reviewed by a lawyer. It describes what the
          product does today.
        </Notice>
        <p className="small muted">Draft dated December 24, 2026</p>
        <section>
          <h2>Privacy at a Glance</h2>

          <ul className="bullets">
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
        </section>
        <section>
          <h2>1. Information We Collect and Verify</h2>
          <p>
            TalentSphere helps people show evidence of their work to employers. To do that, we
            process:
          </p>
          <div className="table-scroll" role="region" aria-label="Data we process" tabIndex={0}>
            <table>
              <caption className="sr-only">
                Data we process, by category, with the legal basis for each
              </caption>
              <thead>
                <tr>
                  <th scope="col">Category</th>
                  <th scope="col">Data Elements</th>
                  <th scope="col">Legal Basis (GDPR Art. 6)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Identity & Account</th>
                  <td>
                    Full name, email address, password (stored only as a hash) and sign-in sessions.
                    Sign-up asks for your date of birth to check that you are 16 or older. We do not
                    keep it.
                  </td>
                  <td>Contractual necessity</td>
                </tr>
                <tr>
                  <th scope="row">Work History Evidence</th>
                  <td>
                    Company, title, dates, work email confirmations, the names, email addresses and
                    answers of your referees, and the links you add as evidence.
                  </td>
                  <td>Explicit consent & Contract</td>
                </tr>
                <tr>
                  <th scope="row">Submitted Code</th>
                  <td>
                    The code you submit to a challenge. It is stored but not run or scored today,
                    and sessions are not monitored.
                  </td>
                  <td>Consent</td>
                </tr>
                <tr>
                  <th scope="row">Security & Telemetry</th>
                  <td>
                    IP address in server logs and sign-in limits, and a record of account security
                    events such as password changes. We keep a history of sign-in attempts for 90
                    days. It holds your email and IP address only in a scrambled form.
                  </td>
                  <td>Legitimate interest (Fraud prevention)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>2. Evidence Verification & Reference Confirmation</h2>
          <p>
            To confirm a role by work email, we send a code to the address you give. Personal and
            disposable email addresses are refused for this. When you ask for a reference, we send a
            private link to the email address you give for the referee. We do not check that this
            address belongs to the employer, so a reference shows what the referee said, not who
            employs them.
          </p>
        </section>

        <section>
          <h2>3. Who Can See Your Data</h2>
          <p>Our servers check who is asking before they return your data:</p>
          <ul className="bullets">
            <li>
              <strong>Your profile setting decides:</strong> you choose whether your profile is open
              to anyone, to your connections, to people hiring on TalentSphere, or only to you. Your
              evidence and work history follow the same setting. If you choose anyone, they can be
              seen without signing in.
            </li>
            <li>
              <strong>Employers you apply to:</strong> the hiring team for a job you apply to can
              see your profile, your work history and the evidence you attach, whatever your profile
              setting is. After you withdraw, that application shows them only your name, its status
              and its dates.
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
          <h2>4. Your Rights Under GDPR & CCPA</h2>
          <p>Depending on your jurisdiction, you have the following rights:</p>
          <div>
            <div>
              <h3>Right of Access & Portability</h3>
              <p>
                Use &ldquo;Download my data&rdquo; on your Profile to get a copy of your account
                data as a JSON file.
              </p>
            </div>
            <div>
              <h3>Right to Erasure (Article 17)</h3>
              <p>
                Delete your account from your Profile. We keep some records after that, linked to an
                account number instead of your name: a minimal record of past applications for the
                employer, certificates, courses you created, safety reports and appeals, and
                security and deletion records. We delete what you wrote in a safety report or an
                appeal once the case is decided and can no longer be appealed. We keep invoices,
                because tax law can require it. Backup copies are deleted within 28 more days.
              </p>
              <p>
                If you answered a request for a reference without signing in, we cannot tell that it
                was you. Write to us and we will remove your name and words from it.
              </p>
            </div>
            <div>
              <h3>How long we keep things</h3>
              <p>
                If you keep your account, we delete what an imported file held 30 days after you
                confirm or undo the import, the words of a safety report or an appeal one year after
                the case ends, payment events after 13 months, and most security and hiring audit
                records after two years.
              </p>
            </div>
            <div>
              <h3>Right to Rectification</h3>
              <p>
                Edit your profile, and remove or add work history records and ask for references
                again.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2>5. Data Protection Officer (DPO) & Contact</h2>
          <p>
            Privacy and security inquiries require a verified, actively monitored contact channel.
          </p>
          <div>
            <strong>TalentSphere Privacy Operations</strong>
            {privacyEmail ? (
              <p>
                Privacy inquiries: <a href={`mailto:${privacyEmail}`}>{privacyEmail}</a>
              </p>
            ) : (
              <p data-testid="privacy-contact-unconfigured">
                A verified privacy contact has not been configured. This draft is not ready for a
                public release.
              </p>
            )}
            {securityEmail && (
              <p>
                Security incident reports: <a href={`mailto:${securityEmail}`}>{securityEmail}</a>
              </p>
            )}
          </div>
        </section>
      </div>
    </Page>
  );
};
