import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { lessons } from './lesson/registry';
import { createScormStore, findApi } from './storage/scorm';
import { LessonPlayer } from './ui/LessonPlayer';
import './styles.css';

// The entry of a SCORM package (scorm.html): one lesson, played with the LMS as its store.
// No lesson list, no "All lessons" button, and no author mode (the ?author switch is not read here).
const lesson = lessons[0];
const root = createRoot(document.getElementById('root')!);

if (!lesson) {
  root.render(<p className="message">This package contains no lesson.</p>);
} else {
  const store = createScormStore(lesson, findApi(window));
  root.render(
    <StrictMode>
      <LessonPlayer lesson={lesson} store={store} authorMode={false} />
    </StrictMode>,
  );
}
