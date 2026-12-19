import React from 'react';
import { useEffect, useState } from 'react';
import Topbar from '../components/Topbar';
import { Backdrop, Bonus, Button } from '../components/DesignSystem';
import Sidebar from '../components/Sidebar';
import WebinarCard from '../components/WebinarCard';
import ProgramCard from '../components/ProgramCard';
import initialWebinars from '../data/learning-entry-webinars.json';
import initialPrograms from '../data/learning-entry-programs.json';
import { get, set } from '../storage';
import { currentTopic } from '../data/courseCurriculum';
import '../styles/learning-entry.css';
export default function LearningPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [webinars, setWebinars] = useState(initialWebinars);
  const [programs, setPrograms] = useState(initialPrograms);
  const [onboarding, setOnboarding] = useState(false);
  useEffect(() => {
    get("learning-entry-webinars").then(data => data ? setWebinars(data) : set("learning-entry-webinars", initialWebinars));
    get("learning-entry-programs").then(data => data ? setPrograms(data) : set("learning-entry-programs", initialPrograms));
    get('showLearningOnboarding').then(value => {
      if (value || new URLSearchParams(location.search).has('onboarding')) setOnboarding(true);
      set('showLearningOnboarding', false);
    });
  }, []);
  useEffect(() => { document.body.style.overflow = onboarding ? 'hidden' : ''; if (onboarding) document.querySelector('.onboarding-dialog')?.focus(); return () => { document.body.style.overflow = ''; }; }, [onboarding]);
  return (
    <>
      <div className={"canvas" + (collapsed ? " sidebar-collapsed" : "")}>
        <Topbar balance={0} />
        <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} initialNav="learning" />
        <main className="main-shell" aria-label="Содержимое страницы">
          <section className="course-card" aria-label="Текущий курс">
            <div className="course-card__content">
              <div className="course-card__overview">
                <div className="course-card__details">
                  <span className="course-card__chip">
                    {"Модуль 1"}
                    <span className="course-card__dot" aria-hidden="true">
                    </span>
                    {"Занятие 1 из 15"}
                  </span>
                  <div className="course-card__heading">
                    <h1 className="course-card__title">
                      {currentTopic(false).title}
                    </h1>
                    <p className="course-card__subtitle">
                      {"Психоаналитический подход в клинической практике"}
                    </p>
                  </div>
                </div>
                <div className="course-card__progress" aria-label="Прогресс курса: 0 процентов">
                  <span className="course-card__segments" aria-hidden="true">
                    {Array.from({ length: 80 }, (_, index) => <span key={index} />)}
                  </span>
                  <span className="course-card__progress-value">
                    {"0%"}
                    <img className="course-card__progress-icon" src="/assets/2260790625b53b95.svg" width="20" height="20" alt="" />
                  </span>
                </div>
              </div>
              <div className="course-card__actions">
                <Button as="a" href="/features/main/lesson-completed.html" className="course-card__start">
                  {"Начать учиться"}
                </Button>
                <a className="course-card__passport" href="/features/main/course-passport.html?from=entry">
                  {"В паспорт курса"}
                  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="m7.5 4.2 5 5.8-5 5.8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />

                  </svg>
                </a>
              </div>
            </div>
            <section className="course-card__panel" aria-labelledby="course-progress-title">
              <h2 className="course-card__panel-title" id="course-progress-title">
                <img src="/assets/613ec033e6aec3ac.svg" width="16" height="16" alt="" />
                {"Прогресс по курсу"}
              </h2>
              <div className="course-card__metrics">
                <div className="course-card__metric" aria-label="1 день учёбы">
                  <div className="course-card__metric-score">
                    <img className="course-card__laurel-pair" src="/assets/e29d2a7971007e3c.svg" width="91" height="45" alt="" />
                    <strong>
                      {"1"}
                    </strong>
                  </div>
                  <span className="course-card__metric-label">
                    {"день"}
                    <br />
                    {"учёбы"}
                  </span>
                </div>
                <div className="course-card__gauge" role="progressbar" aria-label="Прогресс по курсу" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100">
                  <img className="course-card__gauge-ring" src="/assets/2edffdcbe238aa16.svg" width="177" height="177" alt="" />
                  <div className="course-card__gauge-value">
                    <strong>
                      {"0"}
                    </strong>
                    <span>
                      {"из 100 %"}
                    </span>
                  </div>
                </div>
                <div className="course-card__metric" aria-label="Текущая оценка: 0">
                  <div className="course-card__metric-score">
                    <img className="course-card__laurel-pair" src="/assets/e29d2a7971007e3c.svg" width="91" height="45" alt="" />
                    <strong>
                      {"0"}
                    </strong>
                  </div>
                  <span className="course-card__metric-label">
                    {"текущая"}
                    <br />
                    {"оценка"}
                  </span>
                </div>
              </div>
            </section>
          </section>
          <section className="achievements" aria-labelledby="achievements-title">
            <h2 className="achievements__title" id="achievements-title">
              {"Мои достижения и бонусы"}
            </h2>
            <ul className="achievements__list">
              <Bonus icon="/assets/8dff904cb3ad653e.png" title="Бонусов" action="обменять" chevron="/assets/fa7321de3a231700.svg" />
              <Bonus icon="/assets/3ba786849e7c39fc.png" title="Цель" action="добавить" chevron="/assets/fa7321de3a231700.svg" />
              <Bonus icon="/assets/9994fa943ca17aa0.png" title="Достижения" action="посмотреть" chevron="/assets/fa7321de3a231700.svg" />
            </ul>
          </section>
          <section className="events-section" aria-labelledby="events-title">
            <div className="events-section__heading">
              <h2 className="events-section__title" id="events-title">
                {"Актуальные мероприятия"}
              </h2>
              <button className="events-section__all" type="button">
                {"все мероприятия"}
              </button>
            </div>
            <div className="events-section__cards" id="webinar-cards">
              {[...webinars, ...webinars.slice(-1), ...webinars.slice(-1)].map((item, index) => <WebinarCard key={index} item={item} inert={index >= webinars.length} />)}
            </div>
          </section>
          <section className="recommendations-section" aria-labelledby="recommendations-title">
            <div className="recommendations-section__heading">
              <h2 className="recommendations-section__title" id="recommendations-title">
                {"Рекомендации специально для вас"}
              </h2>
              <a className="recommendations-section__all" href="/features/main/library.html#library-recommendations-title">
                {"все программы"}
              </a>
            </div>
            <div className="recommendations-section__cards" id="program-cards">
              {[...programs, ...programs.slice(-1), ...programs.slice(-1)].map((item, index) => <ProgramCard key={index} item={item} inert={index >= programs.length} />)}
            </div>
          </section>
        </main>
        <footer className="footer">
          <p className="footer__copyright">
            {"АНО \"Национальный исследовательский университет дополнительного образования и профессионального обучения имени К.Д. Ушинского\" © 2026"}
          </p>
        </footer>
      </div>
      <div className="onboarding-layer" id="learning-onboarding" hidden={!onboarding}>
        <Backdrop />
        <section className="onboarding-dialog" role="dialog" aria-modal="true" aria-labelledby="onboarding-title" aria-describedby="onboarding-description" tabIndex="-1">
          <div className="onboarding-illustration" role="img" aria-label="На странице «Моё обучение» подсвечена кнопка «Начать учиться»">
          </div>
          <div className="onboarding-copy">
            <h2 id="onboarding-title">
              {"Чтобы начать, нажми кнопку"}
            </h2>
            <p id="onboarding-description">
              {"Результаты рейтинга виды на первой странице с кнопкой продолжить"}
              <br />
              {"ты можешь сразу влиться в учебный поток."}
            </p>
          </div>
          <div className="onboarding-footer">
            <div className="onboarding-arrows" aria-hidden="true">
              <span className="onboarding-arrow">
                <svg viewBox="0 0 20 20">
                  <path d="m12.5 4.2-5 5.8 5 5.8" />

                </svg>
              </span>
              <span className="onboarding-arrow">
                <svg viewBox="0 0 20 20">
                  <path d="m7.5 4.2 5 5.8-5 5.8" />

                </svg>
              </span>
            </div>
            <span className="onboarding-step">
              {"1 из 5"}
            </span>
            <button className="onboarding-close" type="button" onClick={() => setOnboarding(false)}>
              {"Закрыть"}
            </button>
          </div>
        </section>
      </div>
    </>
  );
}
