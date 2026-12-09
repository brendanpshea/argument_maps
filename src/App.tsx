import { useEffect, useRef, useState } from 'react';
import { course, isCourseActivity } from './course/course';
import { findLesson } from './lesson/registry';
import { localProgressStore } from './storage/progress';
import { CourseHome, SamplesPage } from './ui/CourseSite';
import { LessonPlayer } from './ui/LessonPlayer';

/** Hash routes (`#/lesson/<id>`) work on GitHub Pages and inside SCORM packages alike. */
function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  const [path, query = ''] = hash.replace(/^#/, '').split('?');
  return { path, params: new URLSearchParams(query) };
}

/**
 * Routes: the course home (anything else), `#/samples`, and `#/lesson/<id>` (`?author` for author mode).
 * The course comes from course/course.yaml (src/course/course.ts).
 */
export function App() {
  const { path, params } = useHashRoute();
  const match = path.match(/^\/lesson\/([\w-]+)$/);
  const lesson = match ? findLesson(match[1]) : undefined;
  const samples = path === '/samples';

  // A new page: move focus to its heading, so screen readers start there instead of at
  // whatever was focused before. (Not on first load, where the browser starts at the top.)
  const first = useRef(true);
  useEffect(() => {
    if (!lesson) document.title = samples ? `Samples · ${course.site}` : `${course.title} · ${course.site}`;
    if (first.current) {
      first.current = false;
      return;
    }
    if (!lesson) window.scrollTo(0, 0);
    requestAnimationFrame(() => document.querySelector<HTMLElement>('#lesson-title, #page-title')?.focus());
  }, [path]);

  if (lesson) {
    // Course activities go back to the course; sample lessons to the samples.
    const inCourse = isCourseActivity(lesson.id);
    return (
      <LessonPlayer
        key={lesson.id}
        lesson={lesson}
        store={localProgressStore}
        authorMode={params.has('author')}
        exitLabel={inCourse ? '← Course home' : '← Samples'}
        onExit={() => (window.location.hash = inCourse ? '/' : '/samples')}
      />
    );
  }
  if (samples) return <SamplesPage findLesson={findLesson} store={localProgressStore} />;
  return <CourseHome findLesson={findLesson} store={localProgressStore} notFound={!!match} />;
}
