// Registry: F-01.
import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AuthFrame } from '../components/AuthFrame.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { CSRF_HEADER, forgetSessionEnded, peekSessionEnded, storeSession } from '../lib/session.js';
import { apiErrorFromResponse, requestFailureMessage } from '../lib/api.js';
import { resolveReturnPath } from '../lib/return-path.js';
import { Button, Input, Notice, Page } from '../components/ui/index.js';

type LoginError = { message: string; field?: 'email' | 'password' };

export const LoginPage: React.FC = () => {
  usePageMeta(
    'Sign in',
    'Sign in to TalentSphere to manage your work history, applications and hiring.'
  );

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<LoginError | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  // Why the previous session ended, if it ended on its own (lib/api.ts).
  // Shown once: read here, forgotten after mount so a reload does not repeat it.
  const [sessionEnded, setSessionEnded] = useState<string | null>(peekSessionEnded);
  useEffect(() => {
    forgetSessionEnded();
  }, []);

  // State updates land after React re-renders, so two submits in the same tick
  // would both pass a `loading` check. A ref is set synchronously.
  const inFlight = useRef(false);

  const invalid = (field: 'email' | 'password', message: string) => {
    setError({ message, field });
    document.getElementById(`login-${field}`)?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlight.current) return;
    setError(null);
    setSessionEnded(null);

    // Validation
    if (!email.trim() || !email.includes('@')) {
      invalid('email', 'Please enter a valid email address.');
      return;
    }
    if (!password) {
      invalid('password', 'Enter your password.');
      return;
    }

    inFlight.current = true;
    setLoading(true);
    // Stays true through the short delay before the next page, so a second
    // press cannot sign in again.
    let signedIn = false;

    try {
      let res: Response;
      try {
        // Plain fetch on purpose: here a 401 means "wrong credentials", not
        // "dead session" (see lib/api.ts apiFetch).
        res = await fetch('/api/v1/auth/login', {
          method: 'POST',
          // The CSRF header marks a browser call: the API answers with the
          // httpOnly cookie only, never the token in the body (ADR-035).
          headers: { 'Content-Type': 'application/json', [CSRF_HEADER]: '1' },
          body: JSON.stringify({ email, password }),
          // A hung request must end, as in apiJson.
          signal: AbortSignal.timeout(20_000),
        });
      } catch (err) {
        // No response at all: offline, DNS, timeout. Not a credentials problem.
        setError({ message: requestFailureMessage(err) });
        return;
      }

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        setError({
          message:
            res.status === 401
              ? (body?.error?.message ?? 'Failed to sign in. Please verify your credentials.')
              : // 5xx bodies are masked, 429 and validation read as in apiJson.
                apiErrorFromResponse(res, body).message,
        });
        return;
      }

      const data = await res.json();
      if (!data?.user) {
        setError({ message: 'Failed to sign in. Please verify your credentials.' });
        return;
      }
      storeSession(data.user);
      signedIn = true;

      setSuccess(true);
      setTimeout(() => {
        // ?return= (from a guarded deep link) decides the destination;
        // without it, sign-in lands on the dashboard as before.
        navigate(resolveReturnPath(searchParams.get('return'), window.location.origin), {
          replace: true,
        });
      }, 400);
    } catch {
      // A 2xx whose body is not JSON (a proxy error page): not a credentials problem.
      setError({ message: 'TalentSphere sent an unexpected response. Try again in a moment.' });
    } finally {
      if (!signedIn) {
        inFlight.current = false;
        setLoading(false);
      }
    }
  };

  return (
    <AuthFrame>
      <Page title="Sign in to TalentSphere" width="form">
        <div className="stack">
          {sessionEnded && <Notice data-testid="login-session-ended">{sessionEnded}</Notice>}
          {error && (
            <Notice tone="error" id="login-error" data-testid="login-error">
              {error.message}
            </Notice>
          )}
          {success && (
            <Notice tone="success" data-testid="login-success">
              Signed in. Opening your account…
            </Notice>
          )}
          <form onSubmit={handleSubmit} data-testid="login-form">
            <Input
              id="login-email"
              label="Email address"
              type="email"
              name="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error?.field === 'email' && e.target.value.includes('@')) setError(null);
              }}
              aria-invalid={error?.field === 'email' || undefined}
              aria-describedby={error?.field === 'email' ? 'login-error' : undefined}
              data-testid="login-email"
            />
            <Input
              id="login-password"
              label="Password"
              type="password"
              name="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error?.field === 'password' && e.target.value) setError(null);
              }}
              aria-invalid={error?.field === 'password' || undefined}
              aria-describedby={error?.field === 'password' ? 'login-error' : undefined}
              data-testid="login-password"
            />
            <div className="spread">
              <Button type="submit" variant="primary" loading={loading} data-testid="login-submit">
                {loading ? 'Signing in…' : 'Sign in'}
              </Button>
              <Link to="/forgot-password" className="tap" data-testid="login-forgot-link">
                Forgot password?
              </Link>
            </div>
          </form>
          <hr />
          <p>
            New to TalentSphere?{' '}
            <Link to="/signup" data-testid="login-signup-link">
              Create an account
            </Link>
          </p>
        </div>
      </Page>
    </AuthFrame>
  );
};
