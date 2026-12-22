import React, { useCallback, useEffect, useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { ApiError, apiJson, errorMessage } from '../lib/api.js';
import { ResumeFiles } from '../components/ResumeFiles.js';
import {
  Button,
  Input,
  LoadError,
  Loading,
  Notice,
  Page,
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
  updatedAt: string;
}

const TEMPLATE_OPTIONS: ReadonlyArray<{ value: Template; label: string }> = [
  { value: 'modern', label: 'Modern' },
  { value: 'minimal', label: 'Minimal' },
  { value: 'executive', label: 'Executive' },
  { value: 'technical', label: 'Technical' },
];

/** The API names the field it refused: mark that one and put the cursor there. */
const FIELD_IDS: Record<string, string> = {
  title: 'resume-title',
  headline: 'resume-headline',
  summary: 'resume-summary',
  contactEmail: 'resume-contact-email',
};

const EMPTY_FORM = {
  title: '',
  template: 'modern' as Template,
  headline: '',
  summary: '',
  contactEmail: '',
};

export const ResumesPage: React.FC = () => {
  usePageMeta('Resumes', 'Build a resume from your profile and the evidence you have.');
  const [resumes, setResumes] = useState<Resume[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [created, setCreated] = useState<string | null>(null);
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

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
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
      const issue =
        err instanceof ApiError && Array.isArray(err.details)
          ? (err.details[0] as { path?: string; message?: string } | undefined)
          : undefined;
      if (issue?.path && issue.message && FIELD_IDS[issue.path]) {
        setFieldError({ field: issue.path, message: issue.message });
        document.getElementById(FIELD_IDS[issue.path])?.focus();
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <Page title="Resumes" lead="Build a resume here, or keep a file you already have.">
      <Section title="Your resumes" headingId="resume-list-heading" split first>
        {loadError && <LoadError message={loadError} onRetry={load} />}
        {!loadError && resumes === null && <Loading label="Loading your resumes…" rows={1} />}
        {resumes?.length === 0 && (
          <p data-testid="resume-empty">No resumes yet. Create one below.</p>
        )}
        <ul className="rows rows--bare" data-testid="resume-list">
          {resumes?.map((resume) => (
            <li key={resume.id} className="row row--tight">
              <h3>{resume.title}</h3>
              {resume.headline && <p>{resume.headline}</p>}
              <p className="row__meta">
                Template: {TEMPLATE_OPTIONS.find((o) => o.value === resume.template)?.label}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="New resume" lead="Each one keeps its own template." split>
        <form onSubmit={create} noValidate className="formcol">
          <Input
            id="resume-title"
            error={fieldMessage('title')}
            label="Resume title"
            optional
            value={form.title}
            maxLength={255}
            onChange={(e) => set('title', e.target.value)}
            data-testid="resume-title"
          />
          <Select
            id="resume-template"
            label="Template"
            value={form.template}
            onChange={(e) => set('template', e.target.value as Template)}
            options={TEMPLATE_OPTIONS}
            data-testid="resume-template"
          />
          <Input
            id="resume-headline"
            error={fieldMessage('headline')}
            label="Headline"
            optional
            value={form.headline}
            maxLength={255}
            onChange={(e) => set('headline', e.target.value)}
            data-testid="resume-headline"
          />
          <TextArea
            id="resume-summary"
            error={fieldMessage('summary')}
            label="Summary"
            optional
            value={form.summary}
            maxLength={5000}
            rows={4}
            onChange={(e) => set('summary', e.target.value)}
            data-testid="resume-summary"
          />
          <Input
            id="resume-contact-email"
            error={fieldMessage('contactEmail')}
            label="Contact email"
            optional
            type="email"
            value={form.contactEmail}
            onChange={(e) => set('contactEmail', e.target.value)}
            data-testid="resume-contact-email"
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
    </Page>
  );
};
