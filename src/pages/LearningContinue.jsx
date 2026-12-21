import React from 'react';
import { useEffect, useState } from 'react';
import Topbar from '../components/Topbar';
import { Bonus } from '../components/DesignSystem';
import CurrentCourseCard from '../components/CurrentCourseCard';
import CourseProgressPanel from '../components/CourseProgressPanel';
import Sidebar from '../components/Sidebar';
import WebinarCard from '../components/WebinarCard';
import ProgramCard from '../components/ProgramCard';
import initialWebinars from '../data/learning-continue-webinars.json';
import initialPrograms from '../data/learning-continue-programs.json';
import { get, set } from '../storage';
import { courseTitle, currentTopic } from '../data/courseCurriculum';
import { parallelCourse } from '../data/parallelCourse';

export default function LearningPage() {
  const showCurrentCourses = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('tab') === 'current';
  const [collapsed, setCollapsed] = useState(false);
  const [webinars, setWebinars] = useState(initialWebinars);
  const [programs, setPrograms] = useState(initialPrograms);
  const [onboarding, setOnboarding] = useState(false);
  useEffect(() => {
    get("learning-continue-webinars").then(data => data ? setWebinars(data) : set("learning-continue-webinars", initialWebinars));
    get("learning-continue-programs").then(data => data ? setPrograms(data) : set("learning-continue-programs", initialPrograms));
  }, []);
  useEffect(() => { document.body.style.overflow = onboarding ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [onboarding]);
  return (
    <>
      <div className={"canvas" + (collapsed ? " sidebar-collapsed" : "")}>
        <Topbar balance={36} />
        <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} initialNav={showCurrentCourses ? "current" : "learning"} continuing />
        <main className="main-shell" aria-label="Содержимое страницы">
          <section className={showCurrentCourses ? "current-courses" : undefined} aria-label={showCurrentCourses ? "Текущие курсы" : "Текущий курс"}>
            <CurrentCourseCard
              heading="h1"
              module="Модуль 2"
              lessonCount="Занятие 12 из 25"
              title={currentTopic(true).title}
              course={courseTitle}
              progress={25}
              activeSegments={28}
              lessonHref="/features/main/lesson-completed-continue.html"
              passportHref="/features/main/course-passport-continue.html"
              progressPanel={!showCurrentCourses && <CourseProgressPanel continuing />}
            />
            {showCurrentCourses && <CurrentCourseCard
              module="Модуль 3"
              lessonCount="Занятие 3 из 15"
              title={parallelCourse.topic}
              course={parallelCourse.title}
              progress={32}
              activeSegments={34}
              lessonHref={parallelCourse.lessonHref}
              passportHref={parallelCourse.passportHref}
            />}
          </section>
          <section className="achievements" aria-labelledby="achievements-title">
            <h2 className="achievements__title" id="achievements-title">
              {"Мои достижения и бонусы"}
            </h2>
            <ul className="achievements__list">
              <Bonus icon="/assets/37e5ee35c24b5da8.png" title="36 бонусов" action="обменять" chevron="/assets/fa7321de3a231700.svg" />
              <Bonus icon="/assets/f2617b6df533776d.png" title="Цель" action="добавить" chevron="/assets/fa7321de3a231700.svg" />
              <Bonus icon="/assets/1d6aa0b3239c3754.png" title="Достижения" action="посмотреть" chevron="/assets/fa7321de3a231700.svg" />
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
    </>
  );
}
