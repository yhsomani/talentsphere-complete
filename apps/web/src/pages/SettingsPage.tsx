// Registry: F-15.
import React, { useCallback, useEffect, useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { useAction } from '../hooks/useAction.js';
import { useUnsavedChanges } from '../hooks/useUnsavedChanges.js';
import { apiJson, errorMessage } from '../lib/api.js';
import { useSession } from '../lib/SessionContext.js';
import { describePwaCapability, usePwaCapability } from '../pwa.js';
import { visibilityOptions, type ProfileVisibility } from '../lib/visibility.js';
import {
  Button,
  ButtonLink,
  Check,
  LoadError,
  Loading,
  Notice,
  Page,
  Section,
  Select,
} from '../components/ui/index.js';

type Theme = 'light' | 'dark' | 'system';
type DirectMessages = 'everyone' | 'connections_only' | 'none';
type Digest = 'realtime' | 'daily' | 'weekly' | 'none';

// The preference fields the account settings API accepts. The stored BYO AI key
// and two-factor are left out on purpose: a key needs encrypted secret storage,
// and two-factor changes how people sign in, so each belongs to its own flow.
// Only controls the product acts on are shown (C-29): profile visibility,
// connection requests and who can send messages. Email and activity display are
// read only by parked features (apps/api/src/parked.ts); theme, language, time
// zone, search indexing, push, marketing and summary emails, activity emails
// and AI consent are not acted on either. None of these are offered, and their
// saved values round-trip untouched (the form sends only changes).
interface Preferences {
  theme: Theme;
  language: string;
  timezone: string;
  profileVisibility: ProfileVisibility;
  showEmail: boolean;
  showActivity: boolean;
  allowConnectionRequests: boolean;
  allowDirectMessages: DirectMessages;
  searchEngineIndexing: boolean;
  emailNotifications: boolean;
  pushNotifications: boolean;
  marketingEmails: boolean;
  digestFrequency: Digest;
  aiDataUsageConsent: boolean;
}

const PREFERENCE_KEYS: ReadonlyArray<keyof Preferences> = [
  'theme',
  'language',
  'timezone',
  'profileVisibility',
  'showEmail',
  'showActivity',
  'allowConnectionRequests',
  'allowDirectMessages',
  'searchEngineIndexing',
  'emailNotifications',
  'pushNotifications',
  'marketingEmails',
  'digestFrequency',
  'aiDataUsageConsent',
];

// Nobody outside a connection or a job application can message anyone, so
// "everyone" is described as what it allows. An open application overrides the
// other two choices (assertRecipientAcceptsMessages, packages/domain).
const MESSAGE_OPTIONS: ReadonlyArray<{ value: DirectMessages; label: string }> = [
  { value: 'everyone', label: 'Connections and hiring contacts' },
  { value: 'connections_only', label: 'Only people I am connected with' },
  { value: 'none', label: 'Nobody' },
];

const MESSAGE_HINT =
  'While a job application is open, the hiring team and the candidate can still message each other.';

export const SettingsPage: React.FC = () => {
  usePageMeta('Settings', 'Choose who can see you and who can reach you on TalentSphere.');
  const session = useSession();
  const app = describePwaCapability(usePwaCapability());
  // baseline is what the server last confirmed; draft is what the form shows.
  const [baseline, setBaseline] = useState<Preferences | null>(null);
  const [draft, setDraft] = useState<Preferences | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const { run, isPending } = useAction();
  const busy = isPending('save');
  const [saved, setSaved] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const { settings } = await apiJson<{ settings: Preferences }>('/api/v1/settings');
      // The retry button is about to go: keep focus in the page.
      if (document.activeElement?.closest('[data-testid="load-error-retry"]')) {
        document.getElementById('main-content')?.focus();
      }
      setBaseline(settings);
      setDraft(settings);
      setLoadError(null);
    } catch (err) {
      setLoadError(errorMessage(err));
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const dirty = !!baseline && !!draft && PREFERENCE_KEYS.some((k) => draft[k] !== baseline[k]);
  useUnsavedChanges(dirty);

  const update = <K extends keyof Preferences>(key: K, value: Preferences[K]) => {
    setDraft((current) => (current ? { ...current, [key]: value } : current));
    setSaved(null);
  };

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    void run('save', async () => {
      if (!baseline || !draft) return;
      setError(null);
      setSaved(null);
      // Send only what changed, so a stale tab cannot overwrite other settings.
      const changes = Object.fromEntries(
        PREFERENCE_KEYS.filter((key) => draft[key] !== baseline[key]).map((key) => [
          key,
          draft[key],
        ])
      );
      if (Object.keys(changes).length === 0) {
        setSaved('No changes to save.');
        return;
      }
      try {
        const { settings } = await apiJson<{ settings: Preferences }>('/api/v1/settings', {
          method: 'PATCH',
          body: JSON.stringify(changes),
        });
        setBaseline(settings);
        setSaved('Settings saved.');
      } catch (err) {
        setError(errorMessage(err));
        return;
      }
      // Profile visibility is also stored on the profile, so refresh the session copy.
      // refresh() never throws: its own failures land in session.error, not in this save's error.
      await session.refresh();
    });
  };

  if (loadError) {
    return (
      <Page title="Settings">
        <LoadError message={loadError} onRetry={load} data-testid="settings-load-error" />
      </Page>
    );
  }
  if (!draft) return <Loading label="Loading your settings…" />;

  return (
    <Page title="Settings">
      <form onSubmit={save} noValidate>
        <Section
          title="Privacy"
          lead="Companies you apply to always see your profile."
          headingId="settings-privacy"
          split
        >
          <div role="group" aria-labelledby="settings-privacy" className="formcol">
            <Select
              id="settings-visibility"
              label="Who can see your profile"
              value={draft.profileVisibility}
              onChange={(e) => update('profileVisibility', e.target.value as ProfileVisibility)}
              options={visibilityOptions(baseline?.profileVisibility)}
              data-testid="settings-visibility"
            />
            <Check
              id="settings-allow-connections"
              label="Allow connection requests"
              checked={draft.allowConnectionRequests}
              onChange={(e) => update('allowConnectionRequests', e.target.checked)}
            />
            <Select
              id="settings-direct-messages"
              label="Who can send you messages"
              value={draft.allowDirectMessages}
              onChange={(e) => update('allowDirectMessages', e.target.value as DirectMessages)}
              options={MESSAGE_OPTIONS}
              hint={MESSAGE_HINT}
              data-testid="settings-direct-messages"
            />
          </div>
          <div className="stack gap-above">
            {error && (
              <Notice tone="error" data-testid="settings-error">
                {error}
              </Notice>
            )}
            {saved && (
              <Notice tone="success" takeFocus data-testid="settings-saved">
                {saved}
              </Notice>
            )}
            <Button type="submit" variant="primary" loading={busy} data-testid="settings-save">
              Save settings
            </Button>
          </div>
        </Section>
      </form>
      <Section
        title="Your account"
        lead="Password, other devices, your data and closing your account are on your profile."
        split
      >
        <ButtonLink to="/profile">Go to your profile</ButtonLink>
      </Section>
      {/* Measured in this browser, not claimed (pwa.ts). */}
      <Section title="App on this device" split>
        <p data-testid="pwa-status">{app.detail}.</p>
      </Section>
    </Page>
  );
};
