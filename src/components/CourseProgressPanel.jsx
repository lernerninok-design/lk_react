import React from 'react';
import '../styles/course-progress-panel.css';

const gaugeTicks = Array.from({ length: 69 }, (_, index) => ({
  angle: index * 360 / 69,
  filled: index >= 11 && index < 40,
}));

function ProgressMetric({ label, value, firstLine, secondLine }) {
  return <div className="course-card__metric" aria-label={label}>
    <div className="course-card__metric-score">
      <img className="course-card__laurel-pair" src="/assets/e29d2a7971007e3c.svg" width="91" height="45" alt="" />
      <strong>{value}</strong>
    </div>
    <span className="course-card__metric-label">{firstLine}<br />{secondLine}</span>
  </div>;
}

function RewardIcon() {
  return <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M8.2 1.2c.4 2.4-1.6 3.2-1.6 5.2-.7-.5-1.2-1.3-1.2-2.1C3.9 5.8 3 7.4 3 9.2a5 5 0 0 0 10 0c0-2.5-1.6-4.1-2.3-5.2-.2 1.2-.8 1.9-1.4 2.2.3-2.1-.1-3.6-1.1-5z" />
  </svg>;
}

export default function CourseProgressPanel({ continuing = false }) {
  const days = continuing ? 7 : 1;
  const grade = continuing ? '4,5' : '0';
  const rating = continuing ? 36 : 0;

  return <section className={`course-card__panel${continuing ? ' course-card__panel--continuing' : ''}`} aria-labelledby="course-progress-title">
    <h2 className="course-card__panel-title" id="course-progress-title">
      <img src="/assets/613ec033e6aec3ac.svg" width="16" height="16" alt="" />
      Прогресс по курсу
    </h2>
    <div className="course-card__metrics">
      <ProgressMetric label={continuing ? '7 дней учёбы' : '1 день учёбы'} value={days} firstLine={continuing ? 'дней' : 'день'} secondLine="учёбы" />
      <div className="course-card__gauge" role="progressbar" aria-label="Прогресс по курсу" aria-valuenow={rating} aria-valuemin={0} aria-valuemax={100}>
        {continuing ? <svg className="course-card__gauge-ring" viewBox="0 0 177 177" fill="none" stroke="white" strokeWidth="3.4" strokeLinecap="round" aria-hidden="true">
          {gaugeTicks.map(({ angle, filled }) => <path key={angle} d="M88.5 18.5V7.5" transform={`rotate(${angle} 88.5 88.5)`} opacity={filled ? 1 : 0.2} />)}
        </svg> : <img className="course-card__gauge-ring" src="/assets/2edffdcbe238aa16.svg" width="177" height="177" alt="" />}
        <div className="course-card__gauge-value"><strong>{rating}</strong><span>из 100 %</span></div>
      </div>
      <ProgressMetric label={`Текущая оценка: ${grade}`} value={grade} firstLine="текущая" secondLine="оценка" />
    </div>
    {continuing && <div className="course-card__rewards">
      <button className="course-card__reward" type="button" aria-label="Неделя силы">
        <RewardIcon />
        <span>«Неделя силы»</span>
      </button>
      <button className="course-card__reward course-card__reward--improve" type="button" aria-label="Улучшить текущую оценку">
        <RewardIcon />
        <span>Улучшить <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 4 5-4 5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
      </button>
    </div>}
  </section>;
}
