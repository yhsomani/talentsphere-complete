import React, { useEffect, useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { apiJson, errorMessage } from '../lib/api.js';
import { ResumeFiles } from '../components/ResumeFiles.js';
import {
  Button,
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

const EMPTY_FORM = {
  title: '',
  template: 'modern' as Template,
  headline: '',
  summary: '',
  contactEmail: '',
};

type ResumeForm = typeof EMPTY_FORM;

/** The same five fields for a new resume and for editing one. */
const ResumeFields: React.FC<{
  idPrefix: string;
  form: ResumeForm;
  onChange: <K extends keyof ResumeForm>(key: K, value: ResumeForm[K]) => void;
  /** A new resume without a title gets one from the API. */
  titleOptional?: boolean;
  titleError?: string;
  emailError?: string;
}> = ({ idPrefix, form, onChange, titleOptional, titleError, emailError }) => (
  <>
    <Input
      id={`${idPrefix}-title`}
      label="Resume title"
      optional={titleOptional}
      value={form.title}
      maxLength={255}
      error={titleError}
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
      onChange={(e) => onChange('summary', e.target.value)}
      data-testid={`${idPrefix}-summary`}
    />
    <Input
      id={`${idPrefix}-contact-email`}
      label="Contact email"
      optional
      type="email"
      value={form.contactEmail}
      error={emailError}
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
  const [form, setForm] = useState<ResumeForm>({
    title: resume.title,
    template: resume.template,
    headline: resume.headline ?? '',
    summary: resume.summary ?? '',
    contactEmail: resume.contactEmail ?? '',
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [problems, setProblems] = useState<{ title?: string; email?: string }>({});

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setError(null);
    const contactEmail = form.contactEmail.trim();
    const found = {
      title: form.title.trim() ? undefined : 'Enter a title.',
      // The API takes a valid address or nothing, and "nothing" keeps the old one.
      email:
        resume.contactEmail && !contactEmail
          ? 'This address can be changed but not removed. Enter an email address.'
          : undefined,
    };
    setProblems(found);
    if (found.title || found.email) {
      document.getElementById(`resume-edit-${found.title ? 'title' : 'contact-email'}`)?.focus();
      return;
    }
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
      setBusy(false);
    }
  };

  return (
    <Modal isOpen onClose={onClose} busy={busy} title="Edit resume">
      <form onSubmit={save} noValidate data-testid="resume-edit-form">
        <ResumeFields
          idPrefix="resume-edit"
          form={form}
          onChange={(key, value) => setForm((current) => ({ ...current, [key]: value }))}
          titleError={problems.title}
          emailError={problems.email}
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

  useEffect(() => {
    let active = true;
    apiJson<{ resumes: Resume[] }>('/api/v1/resumes')
      .then(({ resumes: list }) => {
        if (active) setResumes(list);
      })
      .catch((err) => {
        if (active) setLoadError(errorMessage(err));
      });
    return () => {
      active = false;
    };
  }, []);

  const set = <K extends keyof typeof EMPTY_FORM>(key: K, value: (typeof EMPTY_FORM)[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setCreated(null);
  };

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setError(null);
    setCreated(null);
    // Optional fields are sent only when filled, so the API's format checks
    // never see an empty string.
    const body: Record<string, unknown> = { template: form.template };
    if (form.title.trim()) body.title = form.title.trim();
    if (form.headline.trim()) body.headline = form.headline.trim();
    if (form.summary.trim()) body.summary = form.summary.trim();
    if (form.contactEmail.trim()) body.contactEmail = form.contactEmail.trim();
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
    } finally {
      setBusy(false);
    }
  };

  return (
    <Page title="Resumes" lead="Build a resume here, or keep a file you already have.">
      <Section title="Your resumes" headingId="resume-list-heading" split first>
        {loadError && <LoadError message={loadError} />}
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
                <Button
                  size="sm"
                  aria-label={`Edit ${resume.title}`}
                  onClick={() => {
                    setSaved(null);
                    setEditing(resume);
                  }}
                >
                  Edit
                </Button>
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
          <ResumeFields idPrefix="resume" form={form} onChange={set} titleOptional />
          {error && (
            <Notice tone="error" className="gap-below" data-testid="resume-error">
              {error}
            </Notice>
          )}
          {created && (
            <Notice tone="success" className="gap-below" data-testid="resume-created">
              {created}
            </Notice>
          )}
          <Button type="submit" variant="primary" loading={busy} data-testid="resume-create">
            Create resume
          </Button>
        </form>
      </Section>

      <ResumeFiles />
    </Page>
  );
};
