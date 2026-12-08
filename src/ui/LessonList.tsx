import type { Lesson } from '../model/types';
import type { ProgressStore } from '../storage/progress';

interface Props {
  lessons: Lesson[];
  store: ProgressStore;
  notFound?: boolean;
}

export function LessonList({ lessons, store, notFound }: Props) {
  return (
    <main className="lesson-list">
      <h1 tabIndex={-1} id="page-title">
        Argument Maps
      </h1>
      <p className="lede">Practice diagramming arguments (premises, conclusions, objections, and rebuttals) and explanations.</p>
      {notFound && <p className="message">That lesson could not be found.</p>}
      <p>
        <a href="slides.html">Slide decks for teaching →</a>
      </p>
      <ul>
        {lessons.map((lesson) => {
          const progress = store.load(lesson.id);
          const done = progress?.scores.filter((s) => s != null).length ?? 0;
          return (
            <li key={lesson.id}>
              <a href={`#/lesson/${lesson.id}`}>
                <h2>{lesson.title}</h2>
                {lesson.description && <p>{lesson.description}</p>}
                <span className="meta">
                  {lesson.steps.length} {lesson.steps.length === 1 ? 'step' : 'steps'}
                  {lesson.parts.length > 1 && ` · ${lesson.parts.length} parts`}
                  {lesson.parts.every((p) => p.kind === 'explanation') && ' · explanation'}
                  {lesson.parts.every((p) => p.claimMode === 'highlight') ? ' · find the claims yourself' : lesson.parts.some((p) => p.claimMode === 'highlight') ? '' : ' · numbered claims'}
                  {progress && ` · ${progress.completed ? 'completed' : `${done} of ${lesson.steps.length} checked`}`}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
