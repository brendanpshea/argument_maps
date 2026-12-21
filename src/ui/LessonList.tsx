import type { Lesson } from '../model/types';
import type { LessonProgress, ProgressStore } from '../storage/progress';
import { lessonStamp } from '../storage/suspend';

/** How far the student has got, in words, or undefined before they start. */
export function progressText(lesson: Lesson, progress: LessonProgress | null | undefined): string | undefined {
  if (!progress) return undefined;
  const done = progress.scores.filter((s) => s != null).length;
  return progress.completed ? 'completed' : `${done} of ${lesson.steps.length} checked`;
}

/** The facts line under a lesson: steps, parts, kind, claim mode and progress. */
export function lessonMeta(lesson: Lesson, progress: LessonProgress | null | undefined): string {
  const parts = [`${lesson.steps.length} ${lesson.steps.length === 1 ? 'step' : 'steps'}`];
  if (lesson.parts.length > 1) parts.push(`${lesson.parts.length} parts`);
  if (lesson.parts.every((p) => p.kind === 'explanation')) parts.push('explanation');
  if (lesson.parts.every((p) => p.claimMode === 'highlight')) parts.push('find the claims yourself');
  else if (lesson.parts.every((p) => p.claimMode === 'tap')) parts.push('tap the sentences');
  else if (lesson.parts.every((p) => p.claimMode === 'marked')) parts.push('numbered claims');
  const done = progressText(lesson, progress);
  if (done) parts.push(done);
  return parts.join(' · ');
}

interface Props {
  lessons: Lesson[];
  store: ProgressStore;
}

/** Lesson cards, each a link that opens the lesson, with the student's progress. */
export function LessonList({ lessons, store }: Props) {
  return (
    <ul className="lesson-cards">
      {lessons.map((lesson) => {
        const progress = store.load(lesson.id, lessonStamp(lesson));
        return (
          <li key={lesson.id}>
            <a href={`#/lesson/${lesson.id}`}>
              <h3>{lesson.title}</h3>
              {lesson.description && <p>{lesson.description}</p>}
              <span className="meta">{lessonMeta(lesson, progress)}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
