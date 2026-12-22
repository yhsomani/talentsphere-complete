import React, { useCallback, useEffect, useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { ApiError, apiJson, errorMessage } from '../lib/api.js';
import { safeHref } from '../lib/format.js';
import {
  Button,
  Check,
  Empty,
  Input,
  LoadError,
  Loading,
  Notice,
  Page,
  Select,
  TextArea,
} from '../components/ui/index.js';

type Visibility = 'public' | 'connections_only' | 'recruiters_only' | 'private';

interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  projectUrl?: string;
  repoUrl?: string;
  visibility: Visibility;
  featured: boolean;
  createdAt: string;
}

const VISIBILITY_OPTIONS: ReadonlyArray<{ value: Visibility; label: string }> = [
  { value: 'public', label: 'Anyone' },
  { value: 'connections_only', label: 'Only my connections' },
  { value: 'recruiters_only', label: 'Only people hiring on TalentSphere' },
  { value: 'private', label: 'Only me' },
];

/** The API names the field it refused: mark that one and put the cursor there. */
const FIELD_IDS: Record<string, string> = {
  title: 'portfolio-title',
  description: 'portfolio-description',
  projectUrl: 'portfolio-project-url',
  repoUrl: 'portfolio-repo-url',
};

const EMPTY_FORM = {
  title: '',
  description: '',
  projectUrl: '',
  repoUrl: '',
  visibility: 'public' as Visibility,
  featured: false,
};

export const PortfolioPage: React.FC = () => {
  usePageMeta('Portfolio', 'Show the work you have done, with links people can open.');
  const [projects, setProjects] = useState<PortfolioProject[] | null>(null);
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
      const { projects: list } = await apiJson<{ projects: PortfolioProject[] }>(
        '/api/v1/portfolio/projects'
      );
      // The retry button is about to go: keep focus in the page.
      if (document.activeElement?.closest('[data-testid="load-error-retry"]')) {
        document.getElementById('main-content')?.focus();
      }
      setProjects(list);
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
    // Optional links are sent only when filled in, so the API's URL check
    // never sees an empty string.
    const body: Record<string, unknown> = {
      title: form.title.trim(),
      description: form.description.trim(),
      visibility: form.visibility,
      featured: form.featured,
    };
    if (form.projectUrl.trim()) body.projectUrl = form.projectUrl.trim();
    if (form.repoUrl.trim()) body.repoUrl = form.repoUrl.trim();
    setBusy(true);
    try {
      const { project } = await apiJson<{ project: PortfolioProject }>(
        '/api/v1/portfolio/projects',
        { method: 'POST', body: JSON.stringify(body) }
      );
      setProjects((current) => [project, ...(current ?? [])]);
      setForm(EMPTY_FORM);
      setCreated(`Added “${project.title}”.`);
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
    <Page
      title="Portfolio"
      lead="Show the work you have done. Each project can link to a live demo or a repository."
    >
      <div className="beside">
        <section aria-labelledby="portfolio-list-heading">
          <h2 id="portfolio-list-heading" className="sr-only">
            Your projects
          </h2>
          {loadError && <LoadError message={loadError} onRetry={load} />}
          {!loadError && projects === null && <Loading label="Loading your projects…" rows={1} />}
          {projects?.length === 0 && (
            <Empty as="h3" title="No projects yet" data-testid="portfolio-empty">
              Add something you built: what it does, what you did, and a link if there is one.
            </Empty>
          )}
          <ul className="rows rows--bare tiles" data-testid="portfolio-list">
            {projects?.map((project) => {
              const live = safeHref(project.projectUrl);
              const repo = safeHref(project.repoUrl);
              return (
                <li key={project.id} className="row">
                  <h3 className="row__title">{project.title}</h3>
                  <p className="prose prewrap">{project.description}</p>
                  {(live || repo) && (
                    <p className="cluster">
                      {live && (
                        <a href={live} target="_blank" rel="noopener noreferrer">
                          Live link
                        </a>
                      )}
                      {repo && (
                        <a href={repo} target="_blank" rel="noopener noreferrer">
                          Repository
                        </a>
                      )}
                    </p>
                  )}
                  <p className="row__meta">
                    Visible to:{' '}
                    {VISIBILITY_OPTIONS.find((o) => o.value === project.visibility)?.label}
                    {project.featured && '. Featured at the top of your profile'}.
                  </p>
                </li>
              );
            })}
          </ul>
        </section>

        <form onSubmit={create} noValidate className="inset beside__aside beside__aside--form">
          <h2 className="gap-below">Add a project</h2>
          <Input
            id="portfolio-title"
            error={fieldMessage('title')}
            label="Project title"
            value={form.title}
            maxLength={200}
            onChange={(e) => set('title', e.target.value)}
            data-testid="portfolio-title"
          />
          <TextArea
            id="portfolio-description"
            error={fieldMessage('description')}
            label="What you built and what you did"
            hint="At least 10 characters."
            value={form.description}
            maxLength={10000}
            rows={5}
            onChange={(e) => set('description', e.target.value)}
            data-testid="portfolio-description"
          />
          <Input
            id="portfolio-project-url"
            error={fieldMessage('projectUrl')}
            label="Live link"
            optional
            type="url"
            value={form.projectUrl}
            onChange={(e) => set('projectUrl', e.target.value)}
            data-testid="portfolio-project-url"
          />
          <Input
            id="portfolio-repo-url"
            error={fieldMessage('repoUrl')}
            label="Repository link"
            optional
            type="url"
            value={form.repoUrl}
            onChange={(e) => set('repoUrl', e.target.value)}
            data-testid="portfolio-repo-url"
          />
          <Select
            id="portfolio-visibility"
            label="Who can see this project"
            value={form.visibility}
            onChange={(e) => set('visibility', e.target.value as Visibility)}
            options={VISIBILITY_OPTIONS}
            data-testid="portfolio-visibility"
          />
          <div className="field">
            <Check
              id="portfolio-featured"
              label="Feature this project at the top of my profile"
              checked={form.featured}
              onChange={(e) => set('featured', e.target.checked)}
            />
          </div>
          {error && (
            <Notice tone="error" className="gap-below" data-testid="portfolio-error">
              {error}
            </Notice>
          )}
          {created && (
            <Notice tone="success" takeFocus className="gap-below" data-testid="portfolio-created">
              {created}
            </Notice>
          )}
          <Button type="submit" variant="primary" loading={busy} data-testid="portfolio-add">
            Add project
          </Button>
        </form>
      </div>
    </Page>
  );
};
