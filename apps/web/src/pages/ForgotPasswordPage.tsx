// Registry: F-01.
import React, { useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { apiJson, errorMessage } from '../lib/api.js';
import { Button, Input, Notice, Page } from '../components/ui/index.js';

/**
 * Ask for a password reset link (ADR-019). The answer is the same whether or
 * not an account uses the email, so the page says what will happen if one
 * does, never whether one does.
 */
export const ForgotPasswordPage: React.FC = () => {
  usePageMeta('Reset your password', 'Get a link to choose a new TalentSphere password.');
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setError(null);
    if (!email.trim() || !email.includes('@')) {
      setEmailError('Enter the email address you sign in with.');
      document.getElementById('forgot-email')?.focus();
      return;
    }
    setBusy(true);
    try {
      const data = await apiJson<{ message: string }>('/api/v1/auth/password-reset/request', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });
      setSent(data.message);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Page
      title="Reset your password"
      lead="Enter the email you sign in with. We will email you a link to choose a new password."
      back={{ to: '/login', label: 'Back to sign in' }}
      width="form"
    >
      {sent ? (
        <Notice tone="success" takeFocus data-testid="forgot-sent">
          {sent}
        </Notice>
      ) : (
        <form onSubmit={submit} noValidate className="stack" data-testid="forgot-form">
          {error && (
            <Notice tone="error" data-testid="forgot-error">
              {error}
            </Notice>
          )}
          <Input
            id="forgot-email"
            label="Email address"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setEmailError(null);
            }}
            error={emailError ?? undefined}
            data-testid="forgot-email"
          />
          <Button type="submit" variant="primary" loading={busy} data-testid="forgot-submit">
            Email me a reset link
          </Button>
        </form>
      )}
    </Page>
  );
};
