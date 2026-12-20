import React from 'react';
import { Button } from './DesignSystem';
import '../styles/current-courses.css';

export default function CurrentCourseCard({ heading: Heading = 'h2', module, lessonCount, title, course, progress, activeSegments, actionLabel = 'Продолжить обучение', lessonHref, passportHref, progressPanel }) {
  const Passport = passportHref ? 'a' : 'span';

  return (
    <article className="course-card">
      <div className="course-card__content">
        <div className="course-card__overview">
          <div className="course-card__details">
            <span className="course-card__chip">
              {module}
              <span className="course-card__dot" aria-hidden="true" />
              {lessonCount}
            </span>
            <div className="course-card__heading">
              <Heading className="course-card__title">{title}</Heading>
              <p className="course-card__subtitle">{course}</p>
            </div>
          </div>
          <div className="course-card__progress" role="progressbar" aria-label="Прогресс курса" aria-valuenow={progress}>
            <span className="course-card__segments" aria-hidden="true">
              {Array.from({ length: 72 }, (_, index) => <span className={index < activeSegments ? 'is-complete' : undefined} key={index} />)}
            </span>
            <span className="course-card__progress-value" aria-hidden="true">
              {progress}%
              <img className="course-card__progress-icon" src="/assets/2260790625b53b95.svg" width="20" height="20" alt="" />
            </span>
          </div>
        </div>
        <div className="course-card__actions">
          <Button as={lessonHref ? 'a' : 'span'} size="m" href={lessonHref} role={lessonHref ? undefined : 'button'} aria-disabled={lessonHref ? undefined : true} className="course-card__start">
            {actionLabel}
          </Button>
          <Passport className="course-card__passport" href={passportHref} role={passportHref ? undefined : 'link'} aria-disabled={passportHref ? undefined : true}>
            В паспорт курса
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="m7.5 4.2 5 5.8-5 5.8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Passport>
        </div>
      </div>
      {progressPanel}
    </article>
  );
}
