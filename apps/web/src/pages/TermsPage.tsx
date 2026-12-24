// Registry: F-02.
import React from 'react';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { Notice, Page } from '../components/ui/index.js';

export const TermsPage: React.FC = () => {
  usePageMeta(
    'Terms of Service',
    'TalentSphere terms of service and integrity standards governing verification, references, and platform use.'
  );

  return (
    <Page
      title="Terms of Service & Verification Standards"
      lead="These terms govern your access to TalentSphere, work history and evidence checks, coding challenges, and employer interactions."
      width="narrow"
    >
      <div className="legal">
        <Notice tone="warning" role="note" data-testid="legal-draft-notice">
          These terms are a draft that has not been reviewed by a lawyer, including the dispute
          resolution clause. They are not yet a final agreement.
        </Notice>
        <p className="small muted">Legal agreement. Draft of December 22, 2026</p>
        <section>
          <h2>Credential Integrity Notice</h2>

          <p>
            Employers rely on what you submit here. Submitting fraudulent work history, fabricating
            manager references, or submitting challenge code that someone else wrote for you is a
            material breach of these terms. A moderator can suspend or ban the account.
          </p>
        </section>
        <section>
          <h2>1. Acceptance of Terms</h2>
          <p>
            By registering for an account, submitting work history evidence, submitting coding
            challenges, or using employer hiring tools on TalentSphere (&ldquo;Platform&rdquo;), you
            agree to be bound by these Terms of Service. If you do not agree to these terms, you
            must not access or use the Platform.
          </p>
        </section>

        <section>
          <h2>2. Candidate Attestations & Verification Standards</h2>
          <p>As a candidate submitting evidence to the Talent Graph:</p>
          <ul className="bullets">
            <li>
              <strong>Factual Accuracy:</strong> You warrant that all employment dates, titles, and
              project contributions are accurate and complete to the best of your knowledge.
            </li>
            <li>
              <strong>Manager Reference Integrity:</strong> You must supply authentic corporate or
              institutional email addresses for designated references. Supplying self-controlled
              aliases or disposable addresses is strictly prohibited.
            </li>
            <li>
              <strong>Intellectual Property & Confidentiality:</strong> When linking code
              repositories or pull requests, you warrant that you are legally authorized to share
              such artifacts and that doing so does not violate prior confidentiality agreements or
              third-party trade secrets.
            </li>
          </ul>
        </section>

        <section>
          <h2>3. Coding Challenge Conduct & Academic Honesty</h2>
          <p>
            Coding challenges are not supervised. Submitted code is saved as unverified evidence; it
            is not run or scored yet. When you submit a solution:
          </p>
          <ul className="bullets">
            <li>
              <strong>Sole Authorship:</strong> All code you submit to a challenge must be authored
              solely by you.
            </li>
            <li>
              <strong>No Monitoring:</strong> The platform does not record your keystrokes, your
              screen, your camera, or whether you switch browser tabs.
            </li>
            <li>
              <strong>Prohibition of AI Proxy Agents:</strong> Use of automated agents or external
              humans answering challenges on your behalf is strictly forbidden.
            </li>
          </ul>
        </section>

        <section>
          <h2>4. Employer Commitments & Honest Hiring Policy</h2>
          <p>
            Employers and recruiters using TalentSphere to source and evaluate verified talent must
            adhere to:
          </p>
          <ul className="bullets">
            <li>
              <strong>No Phantom or Ghost Postings:</strong> Every job opportunity posted on
              TalentSphere must correspond to an active, funded requisition with authentic intent to
              hire.
            </li>
            <li>
              <strong>Accurate Compensation Ranges:</strong> All listed roles must state bona fide
              compensation bands in compliance with pay transparency regulations.
            </li>
            <li>
              <strong>Non-Discriminatory Evaluation:</strong> Employers may not use verified score
              distributions for discriminatory purposes unlawful under applicable jurisdiction.
            </li>
          </ul>
        </section>

        <section>
          <h2>5. Price</h2>
          <p>
            TalentSphere is free during the early-access pilot. There are no paid plans, and no
            payment card is collected. Billing, cancellation and refund terms will be added here
            before any paid plan is offered.
          </p>
        </section>

        <section>
          <h2>6. Limitation of Liability & Warranties</h2>
          <p>
            TalentSphere provides the platform and evidence verification &ldquo;as is&rdquo;. A
            verified work history record means only that the checks shown on it were completed, such
            as a code confirmed from a work email address or an answer from a referee. TalentSphere
            does not guarantee the accuracy of what members submit, specific employment outcomes,
            hiring offers, or candidate job performance. To the maximum extent permitted by
            applicable law, TalentSphere shall not be liable for indirect, incidental, or
            consequential damages.
          </p>
        </section>

        <section>
          <h2>7. Governing Law and Dispute Resolution</h2>
          <p>
            These Terms are governed by the laws of the State of Delaware, United States, without
            regard to conflict of law principles. Any dispute arising out of or relating to these
            Terms shall be resolved via binding individual arbitration conducted under the
            commercial arbitration rules of the American Arbitration Association (AAA).
          </p>
        </section>
      </div>
    </Page>
  );
};
