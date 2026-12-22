import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAction } from '../hooks/useAction.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { apiJson, errorMessage } from '../lib/api.js';
import {
  Button,
  ButtonLink,
  Empty,
  Input,
  LoadError,
  Loading,
  Notice,
  Page,
  Select,
} from '../components/ui/index.js';

type Level = 'beginner' | 'intermediate' | 'advanced';

interface CourseSummary {
  id: string;
  title: string;
  slug: string;
  description: string;
  level: Level;
  estimatedDurationMinutes: number;
  moduleCount: number;
  lessonCount: number;
}

/** A search runs once typing pauses, not on every key. */
const SEARCH_PAUSE_MS = 300;

const LEVEL_OPTIONS: ReadonlyArray<{ value: string; label: string }> = [
  { value: '', label: 'All levels' },
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
];

export const LearningPage: React.FC = () => {
  usePageMeta('Learning', 'Browse courses and start one when you are ready.');
  const [courses, setCourses] = useState<CourseSummary[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [level, setLevel] = useState('');
  const [term, setTerm] = useState('');
  const [fetching, setFetching] = useState(true);
  const { run, isPending } = useAction();
  const [enrolled, setEnrolled] = useState<ReadonlySet<string>>(() => new Set<string>());
  const [actionError, setActionError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setTerm(search.trim()), SEARCH_PAUSE_MS);
    return () => window.clearTimeout(timer);
  }, [search]);

  // Only the newest request may answer: a slow earlier one is dropped.
  const latest = useRef(0);
  const load = useCallback(async () => {
    const request = ++latest.current;
    setFetching(true);
    const params = new URLSearchParams();
    if (term) params.set('search', term);
    if (level) params.set('level', level);
    const query = params.toString();
    try {
      const { courses: list } = await apiJson<{ courses: CourseSummary[] }>(
        `/api/v1/courses${query ? `?${query}` : ''}`
      );
      if (request !== latest.current) return;
      setCourses(list);
      setLoadError(null);
    } catch (err) {
      if (request === latest.current) setLoadError(errorMessage(err));
    } finally {
      if (request === latest.current) setFetching(false);
    }
  }, [term, level]);

  useEffect(() => {
    void load();
  }, [load]);

  const enroll = (course: CourseSummary) =>
    run(`enroll:${course.id}`, async () => {
      setActionError(null);
      setNotice(null);
      try {
        await apiJson(`/api/v1/courses/${course.id}/enroll`, { method: 'POST' });
        setEnrolled((current) => new Set(current).add(course.id));
        setNotice(`You are enrolled in "${course.title}".`);
      } catch (err) {
        setActionError(errorMessage(err));
      }
    });

  const filtered = Boolean(term || level);

  return (
    <Page title="Learning" lead="Courses that build the skills employers ask for.">
      <div role="search" className="inset filters filters--two">
        <Input
          id="learning-search"
          label="Search courses"
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          data-testid="learning-search"
        />
        <Select
          id="learning-level"
          label="Level"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          options={LEVEL_OPTIONS}
          data-testid="learning-level"
        />
      </div>

      <div className="stack gap-above gap-below">
        {actionError && (
          <Notice tone="error" data-testid="learning-error">
            {actionError}
          </Notice>
        )}
        {notice && (
          <Notice tone="success" data-testid="learning-notice">
            {notice}
          </Notice>
        )}
        {loadError && <LoadError message={loadError} onRetry={load} />}
      </div>
      <p className="row__meta" role="status" data-testid="learning-status">
        {courses === null
          ? ''
          : fetching
            ? 'Updating the list…'
            : `${courses.length} ${courses.length === 1 ? 'course' : 'courses'}`}
      </p>
      {!loadError && courses === null && <Loading label="Loading courses…" />}
      {courses?.length === 0 && (
        <Empty
          title={filtered ? 'No courses match these filters' : 'No courses are published yet'}
          data-testid="learning-empty"
          action={filtered ? undefined : <Link to="/profile">Go to your profile</Link>}
        >
          {filtered
            ? 'Try a shorter search or another level.'
            : 'Add a skill to your profile while you wait.'}
        </Empty>
      )}

      <ul
        className="rows rows--bare tiles"
        aria-busy={fetching || undefined}
        data-testid="learning-list"
      >
        {courses?.map((course) => (
          <li key={course.id} className="row row--side">
            <div className="row__main">
              <h2 className="row__title">{course.title}</h2>
              <p className="prose">{course.description}</p>
              <p className="row__meta">
                {LEVEL_OPTIONS.find((o) => o.value === course.level)?.label ?? course.level},{' '}
                {course.moduleCount} {course.moduleCount === 1 ? 'module' : 'modules'},{' '}
                {course.lessonCount} {course.lessonCount === 1 ? 'lesson' : 'lessons'}, about{' '}
                {course.estimatedDurationMinutes} minutes
              </p>
            </div>
            <div className="row__side row__actions">
              <ButtonLink
                to={`/learning/${course.id}`}
                size="sm"
                aria-label={`Open course: ${course.title}`}
                data-testid="learning-open"
              >
                Open course
              </ButtonLink>
              <Button
                size="sm"
                loading={isPending(`enroll:${course.id}`)}
                {...(enrolled.has(course.id) ? { 'aria-disabled': true } : {})}
                aria-label={
                  enrolled.has(course.id)
                    ? `Enrolled in ${course.title}`
                    : `Enroll in ${course.title}`
                }
                onClick={() => {
                  if (!enrolled.has(course.id)) void enroll(course);
                }}
                data-testid="learning-enroll"
              >
                {enrolled.has(course.id) ? 'Enrolled' : 'Enroll'}
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </Page>
  );
};
