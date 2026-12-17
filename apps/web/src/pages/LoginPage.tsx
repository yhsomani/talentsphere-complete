import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { colors, spacing } from '@talentsphere/ui';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { CSRF_HEADER, forgetSessionEnded, peekSessionEnded, storeSession } from '../lib/session.js';
import { apiErrorFromResponse, requestFailureMessage } from '../lib/api.js';
import { Button, Input, Notice } from '../components/ui/index.js';

// Resume only same-origin in-app paths from ?return=. This rejects absolute
// URLs (https://evil.example) and protocol-relative ones (//evil.example),
// so the login redirect can never leave the site.
const resolveReturnPath = (value: string | null): string =>
  value && value.startsWith('/') && !value.startsWith('//') ? value : '/dashboard';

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlight.current) return;
    setError(null);
    setSessionEnded(null);

    // Validation
    if (!email.trim() || !email.includes('@')) {
      setError({ message: 'Please enter a valid email address.', field: 'email' });
      return;
    }
    if (!password) {
      setError({ message: 'Enter your password.', field: 'password' });
      return;
    }

    inFlight.current = true;
    setLoading(true);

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

      setSuccess(true);
      setTimeout(() => {
        // ?return= (from a guarded deep link) decides the destination;
        // without it, sign-in lands on the dashboard as before.
        navigate(resolveReturnPath(searchParams.get('return')), { replace: true });
      }, 400);
    } catch {
      // A 2xx whose body is not JSON (a proxy error page): not a credentials problem.
      setError({ message: 'TalentSphere sent an unexpected response. Try again in a moment.' });
    } finally {
      inFlight.current = false;
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '480px', margin: `${spacing.xl} auto` }}>
      <h1
        className="serif-display"
        style={{ fontSize: '2.25rem', fontWeight: 500, marginBottom: spacing.lg }}
      >
        Sign in to TalentSphere
      </h1>

      {sessionEnded && (
        <Notice tone="info" data-testid="login-session-ended" style={{ marginBottom: spacing.md }}>
          {sessionEnded}
        </Notice>
      )}

      {error && (
        <Notice
          tone="error"
          id="login-error"
          data-testid="login-error"
          style={{ marginBottom: spacing.md }}
        >
          {error.message}
        </Notice>
      )}

      {success && (
        <Notice tone="success" data-testid="login-success" style={{ marginBottom: spacing.md }}>
          Authentication successful. Redirecting…
        </Notice>
      )}

      <form onSubmit={handleSubmit} data-testid="login-form">
        <Input
          id="login-email"
          label="Email address"
          type="email"
          name="email"
          required
          data-testid="login-email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
          aria-invalid={error?.field === 'email' || undefined}
          aria-describedby={error?.field === 'email' ? 'login-error' : undefined}
        />
        <Input
          id="login-password"
          label="Password"
          type="password"
          name="password"
          required
          data-testid="login-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          aria-invalid={error?.field === 'password' || undefined}
          aria-describedby={error?.field === 'password' ? 'login-error' : undefined}
        />
        <p style={{ margin: `0 0 ${spacing.lg}`, fontSize: '0.875rem' }}>
          <Link
            to="/forgot-password"
            data-testid="login-forgot-link"
            style={{ color: colors.primary[700], fontWeight: 600 }}
          >
            Forgot password?
          </Link>
        </p>
        <Button
          type="submit"
          loading={loading}
          style={{ width: '100%' }}
          data-testid="login-submit"
        >
          {loading ? 'Signing in…' : 'Sign in'}
        </Button>
      </form>
      <p style={{ marginTop: spacing.lg, color: colors.neutral[600] }}>
        New to TalentSphere?{' '}
        <Link
          to="/signup"
          data-testid="login-signup-link"
          style={{ color: colors.primary[700], fontWeight: 600 }}
        >
          Create an account
        </Link>
      </p>
    </div>
  );
};
