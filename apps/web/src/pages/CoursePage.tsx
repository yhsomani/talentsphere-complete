import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAction } from '../hooks/useAction.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { ApiError, apiJson, errorMessage } from '../lib/api.js';
import type { CourseLesson, CourseModule } from '../lib/course.js';
import { safeHref, sentence } from '../lib/format.js';
import { Button, LoadError, Loading, Notice, Page } from '../components/ui/index.js';

const LESSON_KIND: Record<string, string> = { text: 'Reading' };

interface CourseDetail {
  id: string;
  title: string;
  description: string;
  level: string;
  estimatedDurationMinutes: number;
  modules: CourseModule[];
}

interface Progress {
  enrolled: boolean;
  enrollment?: { progressPercent: number; status: string };
  completedLessonIds?: string[];
  nextLessonId?: string | null;
  /** lessonId -> why it cannot be completed yet (server-computed, BR-047 / BR-22). */
  locked?: Record<string, string>;
  certificate?: { certificateNumber: string; verificationProofHash: string };
}

/**
 * Lesson player (F-07): open a course, read its lessons in order, mark them complete and
 * see progress. The server decides what may be completed; the page only explains it first.
 */
export const CoursePage: React.FC = () => {
  const { id = '' } = useParams();
  const [course, setCourse] = useState<CourseDetail | null>(null);
  const [progress, setProgress] = useState<Progress | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { run, isPending } = useAction();
  const enrolling = isPending('enroll');
  const [justEnrolled, setJustEnrolled] = useState<string | null>(null);
  // Set when a lesson was just completed: announced, and focus moves to the lesson now shown.
  const [completedNote, setCompletedNote] = useState('');
  const lessonHeading = useRef<HTMLHeadingElement>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  usePageMeta(course?.title ?? 'Course', 'Work through the lessons of this course.');

  // The error stays up, with its button busy, until a retry answers.
  const load = useCallback(async () => {
    try {
      const [detail, prog] = await Promise.all([
        apiJson<{ course: CourseDetail }>(`/api/v1/courses/${encodeURIComponent(id)}`),
        apiJson<Progress>(`/api/v1/courses/${encodeURIComponent(id)}/progress`),
      ]);
      setLoadError(null);
      setNotFound(false);
      setCourse(detail.course);
      setProgress(prog);
      setSelectedId(
        (current) =>
          current ?? prog.nextLessonId ?? detail.course.modules[0]?.lessons[0]?.id ?? null
      );
    } catch (err) {
      // A course that does not exist is a final answer; only a failed request is worth retrying.
      if (err instanceof ApiError && err.status === 404) setNotFound(true);
      else setLoadError(errorMessage(err));
    }
  }, [id]);

  useEffect(() => {
    setSelectedId(null);
    setCourse(null);
    setLoadError(null);
    setNotFound(false);
    setJustEnrolled(null);
    setCompletedNote('');
    void load();
  }, [load]);

  useEffect(() => {
    if (completedNote) lessonHeading.current?.focus();
  }, [completedNote, selectedId]);

  const refreshProgress = async () => {
    const prog = await apiJson<Progress>(`/api/v1/courses/${encodeURIComponent(id)}/progress`);
    setProgress(prog);
    return prog;
  };

  const enroll = () =>
    run('enroll', async () => {
      if (!course) return;
      setActionError(null);
      try {
        await apiJson(`/api/v1/courses/${course.id}/enroll`, { method: 'POST' });
        await refreshProgress();
        setJustEnrolled('You are enrolled. Your progress is tracked from here.');
      } catch (err) {
        setActionError(errorMessage(err));
      }
    });

  const complete = (lesson: CourseLesson) =>
    run(`complete:${lesson.id}`, async () => {
      setActionError(null);
      setCompletedNote('');
      try {
        await apiJson(`/api/v1/lessons/${lesson.id}/complete`, { method: 'POST' });
        const prog = await refreshProgress();
        if (prog.nextLessonId) setSelectedId(prog.nextLessonId);
        setCompletedNote('Lesson marked complete.');
      } catch (err) {
        setActionError(errorMessage(err));
      }
    });

  const back = { to: '/learning', label: 'All courses' };

  if (notFound) {
    return (
      <Page title="Course not available" back={back} width="narrow">
        <Notice tone="error" data-testid="course-notfound">
          This course does not exist or is no longer available.
        </Notice>
      </Page>
    );
  }
  if (loadError || !course || !progress) {
    return (
      <Page title="Course" back={back} width="narrow">
        {loadError ? (
          <LoadError message={loadError} onRetry={load} />
        ) : (
          <Loading label="Loading the course…" rows={4} />
        )}
      </Page>
    );
  }

  const completed = new Set(progress.completedLessonIds ?? []);
  const lessons = course.modules.flatMap((m) => m.lessons);
  const selected = lessons.find((l) => l.id === selectedId) ?? null;
  const enrolled = progress.enrolled;
  const percent = Math.round(progress.enrollment?.progressPercent ?? 0);
  const locked = selected ? (progress.locked?.[selected.id] ?? null) : null;
  const canRead = enrolled || Boolean(selected?.isFreePreview);
  const videoLink = selected?.contentType === 'video' ? safeHref(selected.contentBody) : undefined;

  return (
    <div data-testid="course-page">
      <Page title={course.title} lead={course.description} back={back}>
        <div className="stack gap-below">
          <p className="row__meta">
            {sentence(course.level)}, about {course.estimatedDurationMinutes} minutes
          </p>
          {actionError && (
            <Notice tone="error" data-testid="course-error">
              {actionError}
            </Notice>
          )}

          {!enrolled ? (
            <Notice tone="info" className="notice--row">
              <span>Enroll to work through the lessons and track your progress.</span>
              <Button
                variant="primary"
                loading={enrolling}
                onClick={() => void enroll()}
                data-testid="course-enroll"
              >
                Enroll
              </Button>
            </Notice>
          ) : (
            <div className="progress">
              <p data-testid="course-progress">
                {completed.size} of {lessons.length} lessons complete ({percent}%)
              </p>
              <div
                role="progressbar"
                aria-label="Course progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percent}
                className="bars__track"
              >
                <span data-strength="high" style={{ width: `${percent}%` }} />
              </div>
            </div>
          )}

          {justEnrolled && (
            <Notice tone="success" takeFocus data-testid="course-enrolled">
              {justEnrolled}
            </Notice>
          )}

          {progress.certificate && (
            <Notice tone="success" data-testid="course-complete">
              Course complete. Certificate {progress.certificate.certificateNumber}.{' '}
              <Link
                to={`/verify/${progress.certificate.verificationProofHash}`}
                data-testid="course-certificate-link"
              >
                Verification link
              </Link>
            </Notice>
          )}
        </div>

        <div className="course gap-section">
          <nav aria-label="Course outline" className="outline">
            {course.modules.map((m) => (
              <section key={m.id}>
                <h2>{m.title}</h2>
                <ul>
                  {m.lessons.map((l) => {
                    const state = completed.has(l.id)
                      ? 'Done'
                      : enrolled && progress.locked?.[l.id]
                        ? 'Locked'
                        : null;
                    return (
                      <li key={l.id}>
                        <button
                          type="button"
                          data-testid="lesson-item"
                          aria-current={l.id === selectedId ? 'true' : undefined}
                          onClick={() => {
                            setCompletedNote('');
                            setSelectedId(l.id);
                          }}
                        >
                          <span>{l.title}</span> {state && <span className="muted">{state}</span>}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </nav>

          <article className="stack">
            <p className={completedNote ? 'row__meta' : 'sr-only'} role="status">
              {completedNote}
            </p>
            {!selected && <p>This course has no lessons yet.</p>}
            {selected && (
              <>
                <div>
                  <h2 ref={lessonHeading} tabIndex={-1} data-testid="lesson-title">
                    {selected.title}
                  </h2>
                  <p className="row__meta">
                    {LESSON_KIND[selected.contentType] ?? sentence(selected.contentType)}, about{' '}
                    {selected.durationMinutes} minutes
                  </p>
                </div>
                {canRead ? (
                  <div className="prose prewrap lesson" data-testid="lesson-body">
                    {selected.contentBody}
                  </div>
                ) : (
                  <p data-testid="lesson-gated">Enroll to read this lesson.</p>
                )}
                {videoLink && (
                  <p>
                    <a href={videoLink} target="_blank" rel="noopener noreferrer">
                      Watch the video (opens in a new tab)
                    </a>
                  </p>
                )}
                {enrolled && selected.contentType === 'quiz' && (
                  <Notice tone="info">
                    Quiz grading is not available yet. Marking this complete records it as done.
                  </Notice>
                )}
                {enrolled && locked && (
                  <Notice tone="warning" data-testid="lesson-locked">
                    {locked}
                  </Notice>
                )}
                {enrolled && completed.has(selected.id) && (
                  <p data-testid="lesson-done">You completed this lesson.</p>
                )}
                {enrolled && !completed.has(selected.id) && (
                  <Button
                    variant="primary"
                    loading={isPending(`complete:${selected.id}`)}
                    disabled={Boolean(locked)}
                    onClick={() => void complete(selected)}
                    data-testid="lesson-complete"
                  >
                    Mark lesson complete
                  </Button>
                )}
              </>
            )}
          </article>
        </div>
      </Page>
    </div>
  );
};
