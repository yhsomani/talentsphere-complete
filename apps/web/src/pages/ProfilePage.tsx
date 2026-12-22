import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { useUnsavedChanges } from '../hooks/useUnsavedChanges.js';
import { ApiError, apiJson, errorMessage } from '../lib/api.js';
import { useSession, type SessionProfile } from '../lib/SessionContext.js';
import { SessionErrorNotice } from '../components/SessionErrorNotice.js';
import { ChangePasswordForm } from '../components/ChangePasswordForm.js';
import { SignOutOtherDevices } from '../components/SignOutOtherDevices.js';
import { CredentialsSection } from '../components/CredentialsSection.js';
import { SkillsSection } from '../components/SkillsSection.js';
import {
  Button,
  Input,
  Loading,
  Modal,
  Notice,
  Page,
  Section,
  Select,
  TextArea,
} from '../components/ui/index.js';

const PRIVACY_OPTIONS: ReadonlyArray<{ value: SessionProfile['privacy']; label: string }> = [
  { value: 'public', label: 'Anyone' },
  { value: 'connections_only', label: 'Only my connections' },
  { value: 'recruiters_only', label: 'Only people hiring on TalentSphere' },
  { value: 'private', label: 'Only me' },
];

const PRIVACY_HELP: Record<string, string> = {
  public: 'Anyone with the link can see your name, headline, bio and location.',
  recruiters_only: 'Only signed-in hiring accounts can see your profile.',
  private: 'Nobody else can open your profile. Companies you apply to still see it.',
  connections_only: 'Only your connections can see your profile.',
};

type ProfileForm = Pick<SessionProfile, 'privacy'> &
  Record<'fullName' | 'headline' | 'bio' | 'location', string>;

const EMPTY_PROFILE: ProfileForm = {
  fullName: '',
  headline: '',
  bio: '',
  location: '',
  privacy: 'public',
};

const formOf = (p: SessionProfile): ProfileForm => ({
  fullName: p.fullName ?? '',
  headline: p.headline ?? '',
  bio: p.bio ?? '',
  location: p.location ?? '',
  privacy: p.privacy,
});

/** A field the person has not touched follows the server; an edited one is theirs. */
const merge = (draft: ProfileForm, seed: ProfileForm, next: ProfileForm): ProfileForm => ({
  fullName: draft.fullName === seed.fullName ? next.fullName : draft.fullName,
  headline: draft.headline === seed.headline ? next.headline : draft.headline,
  bio: draft.bio === seed.bio ? next.bio : draft.bio,
  location: draft.location === seed.location ? next.location : draft.location,
  privacy: draft.privacy === seed.privacy ? next.privacy : draft.privacy,
});

export const ProfilePage: React.FC = () => {
  usePageMeta('Your profile', 'Edit what people see about you on TalentSphere.');
  const session = useSession();
  const navigate = useNavigate();
  const profile = session.profile;
  const [form, setForm] = useState<ProfileForm>(EMPTY_PROFILE);
  const { fullName, headline, bio, location, privacy } = form;
  const [nameError, setNameError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState('');
  const [deletePassword, setDeletePassword] = useState('');
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [deletePasswordError, setDeletePasswordError] = useState<string | null>(null);
  const [exportBusy, setExportBusy] = useState(false);
  const [exportStatus, setExportStatus] = useState<{
    tone: 'success' | 'error';
    text: string;
  } | null>(null);

  // Seed the form from the server's profile. The session is re-read on
  // reconnect and when another tab signs in, so a reload must not overwrite
  // what is being typed. A different account starts over.
  const seed = useRef<{ userId: string; form: ProfileForm } | null>(null);
  useEffect(() => {
    if (!profile) return;
    const next = formOf(profile);
    const previous = seed.current?.userId === profile.userId ? seed.current.form : null;
    seed.current = { userId: profile.userId, form: next };
    setForm((draft) => (previous ? merge(draft, previous, next) : next));
  }, [profile]);

  const dirty =
    !!profile &&
    !session.isRestricted &&
    (fullName.trim() !== (profile.fullName ?? '') ||
      headline.trim() !== (profile.headline ?? '') ||
      bio.trim() !== (profile.bio ?? '') ||
      location.trim() !== (profile.location ?? '') ||
      privacy !== profile.privacy);
  useUnsavedChanges(dirty);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy || !profile) return;
    setError(null);
    setSaved(false);
    if (fullName.trim().length < 2) {
      setNameError('Your name needs at least 2 characters.');
      document.getElementById('profile-name')?.focus();
      return;
    }
    // Send only what changed, so a stale tab cannot overwrite other fields.
    const changes: Record<string, string> = {};
    if (fullName.trim() !== profile.fullName) changes.fullName = fullName.trim();
    if (headline.trim() !== (profile.headline ?? '')) changes.headline = headline.trim();
    if (bio.trim() !== (profile.bio ?? '')) changes.bio = bio.trim();
    if (location.trim() !== (profile.location ?? '')) changes.location = location.trim();
    if (privacy !== profile.privacy) changes.privacy = privacy;
    if (Object.keys(changes).length === 0) {
      setSaved(true);
      return;
    }
    setBusy(true);
    try {
      await apiJson('/api/v1/profile/me', { method: 'PATCH', body: JSON.stringify(changes) });
      await session.refresh();
      setSaved(true);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  // Closing the dialog (button, Escape or backdrop) starts the next attempt clean (K-13).
  const closeDelete = () => {
    setDeleteOpen(false);
    setDeletePassword('');
    setDeleteConfirm('');
    setDeleteError(null);
    setDeletePasswordError(null);
  };

  const deleteAccount = async () => {
    if (deleteBusy) return;
    setDeleteBusy(true);
    setDeleteError(null);
    setDeletePasswordError(null);
    try {
      // The server asks for the current password before erasing (C-04).
      await apiJson('/api/v1/settings/erasure/execute', {
        method: 'POST',
        body: JSON.stringify({ currentPassword: deletePassword }),
      });
      session.signOut();
      navigate('/', { replace: true });
    } catch (err) {
      // A wrong password belongs to the password field (K-13); anything else
      // (rate limit, conflict, outage) stays in the notice at the top.
      if (
        err instanceof ApiError &&
        err.status === 422 &&
        (err.details as { field?: string } | undefined)?.field === 'currentPassword'
      ) {
        setDeletePasswordError(err.message);
        setDeletePassword('');
        document.getElementById('delete-password')?.focus();
      } else {
        setDeleteError(errorMessage(err));
      }
      setDeleteBusy(false);
    }
  };

  // Gap FE-02: the export existed only as an API call. The server compiles the
  // archive synchronously, so the browser saves the returned JSON directly.
  const exportData = async () => {
    if (exportBusy) return;
    setExportBusy(true);
    setExportStatus(null);
    try {
      const res = await apiJson<{ data: unknown }>('/api/v1/settings/export', {
        method: 'POST',
        body: JSON.stringify({ format: 'json' }),
      });
      const blob = new Blob([JSON.stringify(res.data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'talentsphere-export.json';
      document.body.appendChild(link);
      link.click();
      link.remove();
      // Revoke after the click has been handled, or some browsers cancel the download.
      setTimeout(() => URL.revokeObjectURL(url), 0);
      setExportStatus({
        tone: 'success',
        text: 'Your data has been downloaded as talentsphere-export.json.',
      });
    } catch (err) {
      setExportStatus({ tone: 'error', text: errorMessage(err) });
    } finally {
      setExportBusy(false);
    }
  };

  if (!profile) {
    return session.status === 'error' ? (
      <SessionErrorNotice />
    ) : (
      <Loading label="Loading your profile…" rows={4} />
    );
  }

  const edit =
    (key: keyof ProfileForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { value } = e.target;
      setForm((current) => ({ ...current, [key]: value }));
      setSaved(false);
      if (key === 'fullName') setNameError(null);
    };

  return (
    <Page title="Your profile" lead="This is what recruiters and other members see about you.">
      {/* K-14: a restricted account cannot edit its profile, skills or evidence
          (the API answers 403), so those sections are not offered. Password,
          other devices, export and deletion below stay available. */}
      {session.isRestricted ? (
        <p className="gap-below" data-testid="profile-restricted">
          Editing is paused while your account is restricted.
        </p>
      ) : (
        <>
          <Section title="About you" split>
            <form onSubmit={save} data-testid="profile-form" className="formcol" noValidate>
              <Input
                id="profile-name"
                label="Full name"
                required
                autoComplete="name"
                value={fullName}
                onChange={edit('fullName')}
                error={nameError ?? undefined}
                data-testid="profile-name"
              />
              <Input
                id="profile-headline"
                label="Headline"
                maxLength={160}
                hint="One line about what you do, for example “Backend engineer focused on payments”. Shown next to your name."
                value={headline}
                onChange={edit('headline')}
                data-testid="profile-headline"
              />
              <Input
                id="profile-location"
                label="Location"
                maxLength={100}
                value={location}
                onChange={edit('location')}
                data-testid="profile-location"
              />
              <TextArea
                id="profile-bio"
                label="About you"
                maxLength={2000}
                rows={5}
                value={bio}
                onChange={edit('bio')}
                data-testid="profile-bio"
              />
              <Select
                id="profile-privacy"
                label="Who can see your profile"
                value={privacy}
                onChange={edit('privacy')}
                options={PRIVACY_OPTIONS}
                hint={PRIVACY_HELP[privacy]}
                data-testid="profile-privacy"
              />
              {error && (
                <Notice tone="error" className="gap-below" data-testid="profile-error">
                  {error}
                </Notice>
              )}
              {saved && (
                <Notice tone="success" takeFocus className="gap-below" data-testid="profile-saved">
                  Profile saved.
                </Notice>
              )}
              <Button type="submit" variant="primary" loading={busy} data-testid="profile-save">
                Save profile
              </Button>
            </form>
          </Section>

          <SkillsSection />
          <CredentialsSection />
        </>
      )}

      <Section
        title="Sign-in"
        lead={
          <>
            Signed in as <strong>{session.user?.email}</strong>.
          </>
        }
        split
      >
        <div className="stack--lg">
          <div>
            <h3>Password</h3>
            <p className="gap-below">Changing it signs you out on every other device.</p>
            <ChangePasswordForm />
          </div>
          <div>
            <h3>Other devices</h3>
            <p className="prose gap-below">
              Signed in somewhere you no longer use, or on a computer you share? End every other
              session. This device stays signed in, and your password does not change.
            </p>
            <SignOutOtherDevices />
          </div>
        </div>
      </Section>

      <Section title="Your data" split>
        <div className="stack--lg">
          <div>
            <h3>Download your data</h3>
            <p className="prose gap-below">
              A copy of your profile, work history, references, evidence, applications, messages you
              sent and notifications, as a JSON file.
            </p>
            {exportStatus && (
              <Notice
                tone={exportStatus.tone}
                takeFocus={exportStatus.tone === 'success'}
                className="gap-below"
                data-testid={exportStatus.tone === 'success' ? 'export-done' : 'export-error'}
              >
                {exportStatus.text}
              </Notice>
            )}
            <Button
              loading={exportBusy}
              onClick={() => void exportData()}
              data-testid="export-data"
            >
              Download my data
            </Button>
          </div>
          <div>
            <h3>Delete your account</h3>
            <p className="prose gap-below">
              Removes your name, work history, references and evidence, and withdraws open
              applications. You will be signed out and cannot sign in again. This cannot be undone.
            </p>
            <Button
              variant="danger"
              onClick={() => setDeleteOpen(true)}
              data-testid="delete-account"
            >
              Delete account
            </Button>
          </div>
        </div>
      </Section>

      <Modal
        isOpen={deleteOpen}
        onClose={closeDelete}
        busy={deleteBusy}
        title="Delete your account?"
        description="Type DELETE and enter your password to confirm. Your data is removed immediately."
      >
        {deleteError && (
          <Notice tone="error" className="gap-below" data-testid="delete-error">
            {deleteError}
          </Notice>
        )}
        <Input
          id="delete-confirm"
          label="Type DELETE"
          autoComplete="off"
          value={deleteConfirm}
          onChange={(e) => setDeleteConfirm(e.target.value)}
          data-testid="delete-confirm-input"
        />
        <Input
          id="delete-password"
          label="Current password"
          type="password"
          autoComplete="current-password"
          value={deletePassword}
          error={deletePasswordError ?? undefined}
          onChange={(e) => {
            setDeletePassword(e.target.value);
            setDeletePasswordError(null);
          }}
          data-testid="delete-password-input"
        />
        <div className="cluster">
          <Button
            variant="danger"
            disabled={deleteConfirm !== 'DELETE' || deletePassword.length === 0}
            loading={deleteBusy}
            onClick={() => void deleteAccount()}
            data-testid="delete-confirm"
          >
            Delete permanently
          </Button>
          <Button disabled={deleteBusy} onClick={closeDelete}>
            Keep my account
          </Button>
        </div>
      </Modal>
    </Page>
  );
};
