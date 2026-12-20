import React from 'react';
import { useEffect, useState } from 'react';
import Topbar from '../components/Topbar';
import { Backdrop, Bonus } from '../components/DesignSystem';
import CurrentCourseCard from '../components/CurrentCourseCard';
import CourseProgressPanel from '../components/CourseProgressPanel';
import Sidebar from '../components/Sidebar';
import WebinarCard from '../components/WebinarCard';
import ProgramCard from '../components/ProgramCard';
import initialWebinars from '../data/learning-entry-webinars.json';
import initialPrograms from '../data/learning-entry-programs.json';
import { get, set } from '../storage';
import { courseTitle, currentTopic } from '../data/courseCurriculum';
import '../styles/learning-entry.css';
export default function LearningPage() {
  const showCurrentCourses = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('tab') === 'current';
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
        <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} initialNav={showCurrentCourses ? "current" : "learning"} continuing={false} />
        <main className="main-shell" aria-label="Содержимое страницы">
          <section className={showCurrentCourses ? "current-courses" : undefined} aria-label={showCurrentCourses ? "Текущие курсы" : "Текущий курс"}>
            <CurrentCourseCard
              heading="h1"
              module="Модуль 1"
              lessonCount="Занятие 1 из 15"
              title={currentTopic(false).title}
              course={courseTitle}
              progress={0}
              activeSegments={0}
              actionLabel="Начать учиться"
              lessonHref="/features/main/lesson-completed.html"
              passportHref="/features/main/course-passport.html?from=entry"
              progressPanel={!showCurrentCourses && <CourseProgressPanel />}
            />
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
