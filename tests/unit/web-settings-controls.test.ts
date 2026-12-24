import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { destinationsFor } from '../../apps/web/src/components/navigation.js';
import { messageOptions, visibilityOptions } from '../../apps/web/src/lib/visibility.js';

// C-29: the Settings page offers only controls the product acts on.
// ADR-051: features outside the first release are not offered in the menus.
const read = (file: string) => fs.readFileSync(path.resolve('apps/web/src/pages', file), 'utf8');

describe('Settings page controls (C-29)', () => {
  const source = read('SettingsPage.tsx');

  it('keeps the controls the product acts on', () => {
    for (const id of ['settings-visibility', 'settings-direct-messages', 'settings-save']) {
      expect(source).toContain(`"${id}"`);
    }
  });

  it('does not offer controls that do nothing yet', () => {
    for (const id of [
      'settings-theme',
      'settings-language',
      'settings-timezone',
      'settings-show-email',
      'settings-show-activity',
      'settings-search-indexing',
      'settings-email-notifications',
      'settings-push-notifications',
      'settings-marketing-emails',
      'settings-digest',
      'settings-ai-consent',
      'settings-allow-connections',
    ]) {
      expect(source).not.toContain(`"${id}"`);
    }
  });

  it('still round-trips every saved preference field', () => {
    const keys = source.slice(source.indexOf('const PREFERENCE_KEYS'), source.indexOf('];'));
    for (const key of [
      'theme',
      'language',
      'timezone',
      'showEmail',
      'showActivity',
      'searchEngineIndexing',
      'pushNotifications',
      'marketingEmails',
      'digestFrequency',
      'emailNotifications',
      'aiDataUsageConsent',
      'allowConnectionRequests',
    ]) {
      expect(keys).toContain(`'${key}'`);
    }
  });
});

describe('Profile visibility options (C-29, ADR-051)', () => {
  const values = (saved?: Parameters<typeof visibilityOptions>[0]) =>
    visibilityOptions(saved).map((o) => o.value);

  it('does not offer connections-only while connections are outside the release', () => {
    expect(values('public')).toEqual(['public', 'recruiters_only', 'private']);
    expect(values(undefined)).not.toContain('connections_only');
  });

  it('still shows it to a person who already chose it', () => {
    expect(values('connections_only')).toContain('connections_only');
  });

  it('treats the message choice that needs connections the same way (GAP-353)', () => {
    expect(messageOptions('everyone').map((o) => o.value)).toEqual(['everyone', 'none']);
    expect(messageOptions('connections_only').map((o) => o.value)).toContain('connections_only');
  });

  it('is used by both pages that set it', () => {
    for (const page of ['SettingsPage.tsx', 'ProfilePage.tsx']) {
      expect(read(page)).toContain('options={visibilityOptions(');
    }
  });
});

describe('Navigation shows only what is in the first release (ADR-051)', () => {
  const NEXT = ['/portfolio', '/network', '/learning', '/assessments'];

  it.each([['candidate'], ['recruiter'], ['hiring_manager'], ['platform_admin']])(
    'hides the NEXT features from a %s',
    (role) => {
      const { main, more, account } = destinationsFor({
        signedIn: true,
        restricted: false,
        roles: [role],
      });
      const paths = [...main, ...more, ...account].map((item) => item.path);
      expect(paths.filter((path) => NEXT.includes(path))).toEqual([]);
      expect(paths).toContain('/resumes');
    }
  );
});
