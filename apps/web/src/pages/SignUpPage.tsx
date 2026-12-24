// Registry: F-01.
import React, { useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AuthFrame } from '../components/AuthFrame.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { CSRF_HEADER, storeSession } from '../lib/session.js';
import { apiErrorFromResponse, requestFailureMessage } from '../lib/api.js';
import { Button, Check, Input, Notice, Page } from '../components/ui/index.js';

type Role = 'candidate' | 'recruiter';

const ROLE_CHOICES: ReadonlyArray<{ value: Role; title: string; detail: string }> = [
  {
    value: 'candidate',
    title: 'I’m looking for work',
    detail: 'Build a verified work history and apply to jobs.',
  },
  {
    value: 'recruiter',
    title: 'I’m hiring',
    detail: 'Post jobs and review applicants, once we have set up your company.',
  },
];

// Mirrors RegisterInputSchema (packages/contracts): the server is the
// authority, these checks only save a round trip.
const MIN_PASSWORD = 8;

export const SignUpPage: React.FC = () => {
  usePageMeta(
    'Create your account',
    'Create a TalentSphere account to build a verified work history or to hire.'
  );
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [role, setRole] = useState<Role>(
    params.get('role') === 'recruiter' ? 'recruiter' : 'candidate'
  );
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [error, setError] = useState<{ message: string; field?: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  // State updates land after React re-renders, so two submits in the same tick
  // would both pass a `submitting` check (the second then answered 409 for the
  // account the first had just created). A ref is set synchronously.
  const inFlight = useRef(false);

  const invalid = (field: 'name' | 'email' | 'birth-date' | 'password', message: string) => {
    setError({ message, field });
    document.getElementById(`signup-${field}`)?.focus();
  };

  /** The message under a field goes as soon as what is typed there answers it. */
  const answered = (field: string, valid: boolean) => {
    if (valid && error?.field === field) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (fullName.trim().length < 2) {
      invalid('name', 'Enter your full name.');
      return;
    }
    if (!email.includes('@')) {
      invalid('email', 'Enter a valid email address.');
      return;
    }
    if (!birthDate) {
      invalid('birth-date', 'Enter your full date of birth.');
      return;
    }
    if (password.length < MIN_PASSWORD) {
      invalid('password', `Use at least ${MIN_PASSWORD} characters for your password.`);
      return;
    }
    if (inFlight.current) return;
    inFlight.current = true;
    setSubmitting(true);
    try {
      let res: Response;
      try {
        // Plain fetch: there is no session yet, so a 4xx here is about the
        // form, not an expired sign-in (see lib/api.ts).
        res = await fetch('/api/v1/auth/register', {
          method: 'POST',
          // The CSRF header marks a browser call: the API answers with the
          // httpOnly cookie only, never the token in the body (ADR-035).
          headers: { 'Content-Type': 'application/json', [CSRF_HEADER]: '1' },
          body: JSON.stringify({
            fullName: fullName.trim(),
            email: email.trim(),
            password,
            role,
            dateOfBirth: birthDate,
          }),
          // A hung request must end, as in apiJson.
          signal: AbortSignal.timeout(20_000),
        });
      } catch (err) {
        setError({ message: requestFailureMessage(err) });
        return;
      }
      const body = await res.json().catch(() => null);
      if (!res.ok) {
        // The rules answer with one field, the schema with a list of them.
        const named = body?.error?.details?.field ?? body?.error?.details?.[0]?.path;
        const field =
          named === 'dateOfBirth' ? 'birth-date' : named === 'password' ? 'password' : undefined;
        if (field) document.getElementById(`signup-${field}`)?.focus();
        setError({
          field,
          message:
            res.status === 409
              ? 'An account with this email already exists. Sign in instead.'
              : res.status === 400 || res.status === 422
                ? (body?.error?.details?.[0]?.message ??
                  body?.error?.message ??
                  'We could not create your account. Try again.')
                : // 5xx bodies are masked, 429 reads as in apiJson (GAP-293).
                  apiErrorFromResponse(res, body).message,
        });
        return;
      }
      if (!body?.user) {
        setError({ message: 'We could not create your account. Try again.' });
        return;
      }
      storeSession(body.user);
      navigate(role === 'recruiter' ? '/hiring' : '/dashboard', { replace: true });
    } catch {
      // Not a network failure (handled above): an unexpected client-side error.
      setError({ message: 'We could not create your account. Try again.' });
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  };

  return (
    <AuthFrame>
      <Page
        title="Create your account"
        lead={
          <p>
            Already have one? <Link to="/login">Sign in</Link>
          </p>
        }
        width="form"
      >
        {error && !error.field && (
          <Notice tone="error" className="gap-below" data-testid="signup-error">
            {error.message}
          </Notice>
        )}
        <form onSubmit={handleSubmit} data-testid="signup-form" noValidate>
          <fieldset className="field">
            <legend className="field__label">What brings you here?</legend>
            {ROLE_CHOICES.map((choice) => (
              <div key={choice.value} data-testid={`signup-role-${choice.value}`}>
                <Check
                  type="radio"
                  name="role"
                  value={choice.value}
                  checked={role === choice.value}
                  onChange={() => setRole(choice.value)}
                  label={choice.title}
                  hint={choice.detail}
                />
              </div>
            ))}
          </fieldset>
          <Input
            id="signup-name"
            maxLength={120}
            label="Full name"
            autoComplete="name"
            required
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              answered('name', e.target.value.trim().length >= 2);
            }}
            error={error?.field === 'name' ? error.message : undefined}
            data-testid="signup-name"
          />
          <Input
            id="signup-email"
            label="Email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              answered('email', e.target.value.includes('@'));
            }}
            error={error?.field === 'email' ? error.message : undefined}
            data-testid="signup-email"
          />
          <Input
            id="signup-birth-date"
            label="Date of birth"
            type="date"
            autoComplete="bday"
            required
            hint="You must be 16 or older. We only check this date and do not keep it."
            value={birthDate}
            onChange={(e) => {
              setBirthDate(e.target.value);
              answered('birth-date', e.target.value !== '');
            }}
            error={error?.field === 'birth-date' ? error.message : undefined}
            data-testid="signup-birth-date"
          />
          <Input
            id="signup-password"
            label="Password"
            type="password"
            autoComplete="new-password"
            required
            hint={`At least ${MIN_PASSWORD} characters. A short phrase is easier to remember than symbols.`}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              answered('password', e.target.value.length >= MIN_PASSWORD);
            }}
            error={error?.field === 'password' ? error.message : undefined}
            data-testid="signup-password"
          />
          <Button type="submit" variant="primary" loading={submitting} data-testid="signup-submit">
            {submitting ? 'Creating account…' : 'Create account'}
          </Button>
          <p className="small gap-above">
            By creating an account you agree to the <Link to="/terms">Terms</Link> and acknowledge
            the <Link to="/privacy">Privacy Policy</Link>.
          </p>
        </form>
      </Page>
    </AuthFrame>
  );
};
