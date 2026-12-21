import type { ReactNode } from 'react';
import { course, deckLinks, deckTitle, isBuilt, isStarted, type Unit } from '../course/course';
import type { Lesson } from '../model/types';
import type { ProgressStore } from '../storage/progress';
import { LessonList, progressText } from './LessonList';
import './course-site.css';
import { lessonStamp } from '../storage/suspend';

// The public face of the site: the course home (units in order) and the samples page.
// Both read course/course.yaml (src/course/course.ts). The deck index in src/slides/main.ts
// uses the same stylesheet and classes.

export const REPO_URL = 'https://github.com/brendanpshea/argument_maps';

/** Decorative cut-outs from unit 1 (public/deck-images/u01). */
const STICKERS = ['socrates', 'umbrella', 'megaphone'];

function Masthead({ title, children, back }: { title: string; children?: ReactNode; back?: ReactNode }) {
  return (
    <header className="cs-masthead">
      <div className="cs-masthead-text">
        {back ?? <p className="cs-eyebrow">{course.site}</p>}
        <h1 tabIndex={-1} id="page-title">
          {title}
        </h1>
        {children}
      </div>
      {!back && (
        <div className="cs-stickers" aria-hidden="true">
          {STICKERS.map((name) => (
            <img key={name} className={`cs-sticker cs-sticker-${name}`} src={`deck-images/u01/${name}.png`} alt="" />
          ))}
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="cs-footer">
      <p>
        <strong>{course.title}</strong> by {course.author}. The slides, readings and activities are licensed{' '}
        <a href={course.licenseUrl} rel="license">
          {course.license}
        </a>
        : you may share and adapt them for non-commercial use, with credit.
      </p>
      <p>
        The mapping tool is open source: <a href={REPO_URL}>github.com/brendanpshea/argument_maps</a>.
      </p>
      <p>
        For instructors: each activity is also available as a SCORM package for a learning management system, and the{' '}
        <a href="slides.html">slide decks</a> can be presented straight from the browser.
      </p>
    </footer>
  );
}

const lectureCode = (unit: Unit, i: number) => `${unit.number}${String.fromCharCode(65 + i)}`;

function BuiltUnit({ unit, findLesson, store }: { unit: Unit; findLesson: (id: string) => Lesson | undefined; store: ProgressStore }) {
  const activity = unit.activity ? findLesson(unit.activity) : undefined;
  const progress = activity ? store.load(activity.id, lessonStamp(activity)) : null;
  const status = activity && progressText(activity, progress);
  return (
    <li className="cs-unit cs-unit-built">
      <div className="cs-unit-head">
        <span className="cs-unit-number" aria-hidden="true">
          {unit.number}
        </span>
        <div>
          <h3>
            <span className="visually-hidden">Unit {unit.number}: </span>
            {unit.title}
          </h3>
          <p className="cs-summary">{unit.summary}</p>
        </div>
      </div>
      <ul className="cs-parts">
        {unit.lectures.map((lecture, i) => {
          const code = lectureCode(unit, i);
          const links = lecture.deck ? deckLinks(lecture.deck) : undefined;
          const label = `lecture ${code}`;
          return (
            <li key={i} className="cs-part">
              <p className="cs-part-label">Lecture {code}</p>
              <h4 className="cs-part-title">{lecture.title}</h4>
              {links ? (
                <p className="cs-actions">
                  <a className="cs-button" href={links.slides}>
                    Slides<span className="visually-hidden"> for {label}</span>
                  </a>
                  <a className="cs-link" href={links.chapter}>
                    Chapter<span className="visually-hidden"> for {label}</span>
                  </a>
                  <a className="cs-link" href={links.pdf}>
                    PDF<span className="visually-hidden"> of the chapter for {label}</span>
                  </a>
                </p>
              ) : (
                <p className="cs-coming-note">Coming</p>
              )}
            </li>
          );
        })}
        <li className="cs-part cs-part-activity">
          <p className="cs-part-label">Activity</p>
          {activity ? (
            <>
              <h4 className="cs-part-title">{activity.title.replace(/^Activity \d+:\s*/, '')}</h4>
              {activity.description && <p className="cs-part-desc">{activity.description}</p>}
              <p className="cs-actions">
                <a className="cs-button cs-button-primary" href={`#/lesson/${activity.id}`}>
                  {progress?.completed ? 'Review' : status ? 'Continue' : 'Start'}
                  <span className="visually-hidden"> {activity.title}</span>
                </a>
                {status && <span className="cs-status">{status === 'completed' ? '✓ Completed' : status}</span>}
              </p>
            </>
          ) : (
            <p className="cs-coming-note">Coming</p>
          )}
        </li>
      </ul>
    </li>
  );
}

function ComingUnit({ unit }: { unit: Unit }) {
  return (
    <li className="cs-unit cs-unit-coming">
      <p className="cs-unit-kicker">
        <span className="cs-unit-number-small">Unit {unit.number}</span>
        <span className="cs-tag">Coming</span>
      </p>
      <h3>{unit.title}</h3>
      <p className="cs-summary">{unit.summary}</p>
      <p className="cs-lectures">
        <span className="visually-hidden">Lectures: </span>
        {unit.lectures.map((l) => l.title).join(' · ')}
      </p>
    </li>
  );
}

interface PageProps {
  findLesson: (id: string) => Lesson | undefined;
  store: ProgressStore;
  notFound?: boolean;
}

export function CourseHome({ findLesson, store, notFound }: PageProps) {
  const built = course.units.filter(isBuilt).length;
  return (
    <div className="course-site">
      <Masthead title={course.title}>
        <p className="cs-byline">{course.author}</p>
        <p className="cs-lede">{course.description}</p>
      </Masthead>
      <main className="cs-main">
        {notFound && (
          <p className="cs-message" role="alert">
            That lesson could not be found. Here is the course.
          </p>
        )}
        <section aria-labelledby="units-heading">
          <div className="cs-section-head">
            <h2 id="units-heading">Units</h2>
            <p className="cs-section-note">
              {built === course.units.length
                ? `${built} units`
                : `${built === 1 ? 'Unit 1 is' : `${built} units are`} ready. The rest are being written and appear here as they are finished.`}
            </p>
          </div>
          <ol className="cs-units">
            {course.units.map((unit) =>
              isStarted(unit) ? <BuiltUnit key={unit.number} unit={unit} findLesson={findLesson} store={store} /> : <ComingUnit key={unit.number} unit={unit} />,
            )}
          </ol>
        </section>
        <p className="cs-samples-link">
          <a href="#/samples">Sample lessons and slides →</a>
          <span>Demonstrations of the mapping tool, outside the course sequence.</span>
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}

export function SamplesPage({ findLesson, store }: PageProps) {
  const lessons = course.samples.lessons.map(findLesson).filter((l): l is Lesson => !!l);
  return (
    <div className="course-site">
      <Masthead
        title="Samples"
        back={
          <p className="cs-back">
            <a href="#/">← {course.title}</a>
          </p>
        }
      >
        <p className="cs-lede">
          These lessons and slides are demonstrations of the mapping tool. They are not part of the course sequence.
        </p>
      </Masthead>
      <main className="cs-main">
        <section aria-labelledby="sample-lessons">
          <h2 id="sample-lessons">Sample lessons</h2>
          <LessonList lessons={lessons} store={store} />
        </section>
        {course.samples.decks.length > 0 && (
          <section aria-labelledby="sample-decks">
            <h2 id="sample-decks">Sample slides</h2>
            <ul className="cs-deck-list">
              {course.samples.decks.map((id) => {
                const links = deckLinks(id);
                const title = deckTitle(id);
                return (
                  <li key={id} className="cs-part">
                    <h3 className="cs-part-title">{title}</h3>
                    <p className="cs-actions">
                      <a className="cs-button" href={links.slides}>
                        Slides<span className="visually-hidden"> for {title}</span>
                      </a>
                      <a className="cs-link" href={links.chapter}>
                        Chapter<span className="visually-hidden"> for {title}</span>
                      </a>
                      <a className="cs-link" href={links.pdf}>
                        PDF<span className="visually-hidden"> of the chapter for {title}</span>
                      </a>
                    </p>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
