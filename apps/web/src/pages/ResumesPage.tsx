// Registry: F-13.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { ApiError, apiJson, errorMessage } from '../lib/api.js';
import { ResumeFiles } from '../components/ResumeFiles.js';
import {
  Button,
  ConfirmDialog,
  Input,
  LoadError,
  Loading,
  Modal,
  Notice,
  Page,
  Row,
  Section,
  Select,
  TextArea,
} from '../components/ui/index.js';

type Template = 'modern' | 'minimal' | 'executive' | 'technical';

interface Resume {
  id: string;
  title: string;
  template: Template;
  headline?: string;
  summary?: string;
  contactEmail?: string;
  updatedAt: string;
}

const TEMPLATE_OPTIONS: ReadonlyArray<{ value: Template; label: string }> = [
  { value: 'modern', label: 'Modern' },
  { value: 'minimal', label: 'Minimal' },
  { value: 'executive', label: 'Executive' },
  { value: 'technical', label: 'Technical' },
];

/** The API names the field it refused: mark that one and put the cursor there. */
/** The end of each field's id: the create form and the edit dialog add their prefix. */
const FIELD_IDS: Record<string, string> = {
  title: 'title',
  headline: 'headline',
  summary: 'summary',
  contactEmail: 'contact-email',
};

/** The field the API refused, if it named one that these forms show. */
const refusedField = (err: unknown): { field: string; message: string } | null => {
  const issue =
    err instanceof ApiError && Array.isArray(err.details)
      ? (err.details[0] as { path?: string; message?: string } | undefined)
      : undefined;
  return issue?.path && issue.message && FIELD_IDS[issue.path]
    ? { field: issue.path, message: issue.message }
    : null;
};

const EMPTY_FORM = {
  title: '',
  template: 'modern' as Template,
  headline: '',
  summary: '',
  contactEmail: '',
};

type ResumeForm = typeof EMPTY_FORM;
const FIELDS = Object.keys(EMPTY_FORM) as Array<keyof ResumeForm>;

/** The same five fields for a new resume and for editing one. */
const ResumeFields: React.FC<{
  idPrefix: string;
  form: ResumeForm;
  onChange: <K extends keyof ResumeForm>(key: K, value: ResumeForm[K]) => void;
  /** A new resume without a title gets one from the API. */
  titleOptional?: boolean;
  /** What is wrong with a field, shown beside it. */
  errorFor: (field: string) => string | undefined;
}> = ({ idPrefix, form, onChange, titleOptional, errorFor }) => (
  <>
    <Input
      id={`${idPrefix}-title`}
      label="Resume title"
      optional={titleOptional}
      value={form.title}
      maxLength={255}
      error={errorFor('title')}
      onChange={(e) => onChange('title', e.target.value)}
      data-testid={`${idPrefix}-title`}
    />
    <Select
      id={`${idPrefix}-template`}
      label="Template"
      value={form.template}
      onChange={(e) => onChange('template', e.target.value as Template)}
      options={TEMPLATE_OPTIONS}
      data-testid={`${idPrefix}-template`}
    />
    <Input
      id={`${idPrefix}-headline`}
      label="Headline"
      optional
      value={form.headline}
      maxLength={255}
      error={errorFor('headline')}
      onChange={(e) => onChange('headline', e.target.value)}
      data-testid={`${idPrefix}-headline`}
    />
    <TextArea
      id={`${idPrefix}-summary`}
      label="Summary"
      optional
      value={form.summary}
      maxLength={5000}
      rows={4}
      error={errorFor('summary')}
      onChange={(e) => onChange('summary', e.target.value)}
      data-testid={`${idPrefix}-summary`}
    />
    <Input
      id={`${idPrefix}-contact-email`}
      label="Contact email"
      optional
      type="email"
      value={form.contactEmail}
      error={errorFor('contactEmail')}
      onChange={(e) => onChange('contactEmail', e.target.value)}
      data-testid={`${idPrefix}-contact-email`}
    />
  </>
);

/** Mounted once per edit, so it always starts from the resume as it is stored. */
const EditResume: React.FC<{
  resume: Resume;
  onClose: () => void;
  onSaved: (resume: Resume) => void;
}> = ({ resume, onClose, onSaved }) => {
  const [stored] = useState<ResumeForm>({
    title: resume.title,
    template: resume.template,
    headline: resume.headline ?? '',
    summary: resume.summary ?? '',
    contactEmail: resume.contactEmail ?? '',
  });
  const [form, setForm] = useState(stored);
  const dirty = FIELDS.some((key) => form[key] !== stored[key]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [problems, setProblems] = useState<Record<string, string | undefined>>({});

  // Two clicks in one instant both see `busy` as false; this they share.
  const sending = useRef(false);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending.current) return;
    setError(null);
    const contactEmail = form.contactEmail.trim();
    const found = {
      title: form.title.trim() ? undefined : 'Enter a title.',
      // The API takes a valid address or nothing, and "nothing" keeps the old one.
      contactEmail:
        resume.contactEmail && !contactEmail
          ? 'This address can be changed but not removed. Enter an email address.'
          : undefined,
    };
    setProblems(found);
    if (found.title || found.contactEmail) {
      document.getElementById(`resume-edit-${found.title ? 'title' : 'contact-email'}`)?.focus();
      return;
    }
    sending.current = true;
    setBusy(true);
    try {
      const res = await apiJson<{ resume: Resume }>(`/api/v1/resumes/${resume.id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          title: form.title.trim(),
          template: form.template,
          headline: form.headline.trim(),
          summary: form.summary.trim(),
          ...(contactEmail && { contactEmail }),
        }),
      });
      onSaved(res.resume);
    } catch (err) {
      setError(errorMessage(err));
      const refused = refusedField(err);
      if (refused) {
        setProblems({ [refused.field]: refused.message });
        document.getElementById(`resume-edit-${FIELD_IDS[refused.field]}`)?.focus();
      }
      sending.current = false;
      setBusy(false);
    }
  };

  return (
    <Modal isOpen onClose={onClose} busy={busy} dirty={dirty} title="Edit resume">
      <form onSubmit={save} noValidate data-testid="resume-edit-form">
        <ResumeFields
          idPrefix="resume-edit"
          form={form}
          onChange={(key, value) => {
            setForm((current) => ({ ...current, [key]: value }));
            setProblems((current) => ({ ...current, [key]: undefined }));
          }}
          errorFor={(field) => problems[field]}
        />
        {error && (
          <Notice tone="error" className="gap-below" data-testid="resume-edit-error">
            {error}
          </Notice>
        )}
        <div className="cluster">
          <Button type="submit" variant="primary" loading={busy} data-testid="resume-edit-save">
            Save changes
          </Button>
          <Button onClick={onClose} disabled={busy}>
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export const ResumesPage: React.FC = () => {
  usePageMeta('Resumes', 'Build a resume from your profile and the evidence you have.');
  const [resumes, setResumes] = useState<Resume[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [created, setCreated] = useState<string | null>(null);
  const [editing, setEditing] = useState<Resume | null>(null);
  const [saved, setSaved] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<Resume | null>(null);
  const [removing, setRemoving] = useState(false);
  const [removeError, setRemoveError] = useState<string | null>(null);
  const [fieldError, setFieldError] = useState<{ field: string; message: string } | null>(null);
  const fieldMessage = (field: string) =>
    fieldError?.field === field ? fieldError.message : undefined;

  const load = useCallback(async () => {
    try {
      const { resumes: list } = await apiJson<{ resumes: Resume[] }>('/api/v1/resumes');
      // The retry button is about to go: keep focus in the page.
      if (document.activeElement?.closest('[data-testid="load-error-retry"]')) {
        document.getElementById('main-content')?.focus();
      }
      setResumes(list);
      setLoadError(null);
    } catch (err) {
      setLoadError(errorMessage(err));
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const set = <K extends keyof typeof EMPTY_FORM>(key: K, value: (typeof EMPTY_FORM)[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setCreated(null);
    if (fieldError?.field === key) setFieldError(null);
  };

  const remove = async () => {
    if (!deleting || removing) return;
    setRemoving(true);
    setRemoveError(null);
    try {
      // 404: it is gone already, deleted in another tab.
      await apiJson(`/api/v1/resumes/${deleting.id}`, { method: 'DELETE' }).catch((err) => {
        if (!(err instanceof ApiError && err.status === 404)) throw err;
      });
      setResumes((current) => (current ?? []).filter((r) => r.id !== deleting.id));
      setSaved(`Deleted “${deleting.title}”.`);
      setDeleting(null);
    } catch (err) {
      setRemoveError(errorMessage(err));
    } finally {
      setRemoving(false);
    }
  };

  const sending = useRef(false);
  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending.current) return;
    setError(null);
    setFieldError(null);
    setCreated(null);
    // Optional fields are sent only when filled, so the API's format checks
    // never see an empty string.
    const body: Record<string, unknown> = { template: form.template };
    if (form.title.trim()) body.title = form.title.trim();
    if (form.headline.trim()) body.headline = form.headline.trim();
    if (form.summary.trim()) body.summary = form.summary.trim();
    if (form.contactEmail.trim()) body.contactEmail = form.contactEmail.trim();
    sending.current = true;
    setBusy(true);
    try {
      const { resume } = await apiJson<{ resume: Resume }>('/api/v1/resumes', {
        method: 'POST',
        body: JSON.stringify(body),
      });
      setResumes((current) => [resume, ...(current ?? [])]);
      setForm(EMPTY_FORM);
      setCreated(`Created “${resume.title}”.`);
    } catch (err) {
      setError(errorMessage(err));
      const refused = refusedField(err);
      if (refused) {
        setFieldError(refused);
        document.getElementById(`resume-${FIELD_IDS[refused.field]}`)?.focus();
      }
    } finally {
      sending.current = false;
      setBusy(false);
    }
  };

  return (
    <Page title="Resumes">
      <Section title="Your resumes" headingId="resume-list-heading" split first>
        {loadError && <LoadError message={loadError} onRetry={load} />}
        {!loadError && resumes === null && <Loading label="Loading your resumes…" rows={1} />}
        {resumes?.length === 0 && (
          <p data-testid="resume-empty">No resumes yet. Create one below.</p>
        )}
        <ul className="rows rows--bare" data-testid="resume-list">
          {resumes?.map((resume) => (
            <Row
              key={resume.id}
              className="row--tight"
              side={
                <div className="cluster">
                  <Button
                    size="sm"
                    aria-label={`Edit ${resume.title}`}
                    onClick={() => {
                      setSaved(null);
                      setCreated(null);
                      setEditing(resume);
                    }}
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="quiet-danger"
                    aria-label={`Delete ${resume.title}`}
                    onClick={() => {
                      setSaved(null);
                      setCreated(null);
                      setRemoveError(null);
                      setDeleting(resume);
                    }}
                  >
                    Delete
                  </Button>
                </div>
              }
            >
              <h3>{resume.title}</h3>
              {resume.headline && <p>{resume.headline}</p>}
              <p className="row__meta">
                Template: {TEMPLATE_OPTIONS.find((o) => o.value === resume.template)?.label}
              </p>
            </Row>
          ))}
        </ul>
        {saved && (
          <Notice tone="success" className="gap-above" data-testid="resume-saved">
            {saved}
          </Notice>
        )}
        {editing && (
          <EditResume
            resume={editing}
            onClose={() => setEditing(null)}
            onSaved={(resume) => {
              setResumes((current) =>
                (current ?? []).map((r) => (r.id === resume.id ? resume : r))
              );
              setEditing(null);
              setSaved(`Saved “${resume.title}”.`);
            }}
          />
        )}
      </Section>

      <Section title="New resume" lead="Each one keeps its own template." split>
        <form onSubmit={create} noValidate className="formcol">
          <ResumeFields
            idPrefix="resume"
            form={form}
            onChange={set}
            titleOptional
            errorFor={fieldMessage}
          />
          {error && (
            <Notice tone="error" className="gap-below" data-testid="resume-error">
              {error}
            </Notice>
          )}
          {created && (
            <Notice tone="success" takeFocus className="gap-below" data-testid="resume-created">
              {created}
            </Notice>
          )}
          <Button type="submit" variant="primary" loading={busy} data-testid="resume-create">
            Create resume
          </Button>
        </form>
      </Section>

      <ResumeFiles />

      <ConfirmDialog
        isOpen={deleting !== null}
        title="Delete this resume?"
        confirmLabel="Delete resume"
        danger
        busy={removing}
        error={removeError}
        onConfirm={() => void remove()}
        onClose={() => setDeleting(null)}
      >
        <p>
          “{deleting?.title}” and every copy exported from it will be deleted. Applications you
          already sent do not change. This cannot be undone.
        </p>
      </ConfirmDialog>
    </Page>
  );
};
