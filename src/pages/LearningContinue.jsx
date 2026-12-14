import React from 'react';
import { useEffect, useState } from 'react';
import Topbar from '../components/Topbar';
import NotificationDrawer from '../components/NotificationDrawer';
import '../styles/notifications.css';
import { Bonus, Button } from '../components/DesignSystem';
import Sidebar from '../components/Sidebar';
import WebinarCard from '../components/WebinarCard';
import ProgramCard from '../components/ProgramCard';
import initialWebinars from '../data/learning-continue-webinars.json';
import initialPrograms from '../data/learning-continue-programs.json';
import { get, set } from '../storage';
import '../styles/learning-continue.css';
export default function LearningPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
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
        <Topbar balance={36} notificationsOpen={notificationsOpen} onNotificationsToggle={() => setNotificationsOpen(value => !value)} />
        {notificationsOpen && <NotificationDrawer onClose={() => setNotificationsOpen(false)} />}
        <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} initialNav="learning" />
        <main className="main-shell" aria-label="Содержимое страницы">
          <section className="course-card" aria-label="Текущий курс">
            <div className="course-card__content">
              <div className="course-card__overview">
                <div className="course-card__details">
                  <span className="course-card__chip">
                    {"Модуль 2"}
                    <span className="course-card__dot" aria-hidden="true">
                    </span>
                    {"Занятие 12 из 25"}
                  </span>
                  <div className="course-card__heading">
                    <h1 className="course-card__title">
                      {"Тема 4. Семейные сценарии и созависимость: диагностика, динамика, терапия"}
                    </h1>
                    <p className="course-card__subtitle">
                      {"Психоаналитический подход в клинической практике"}
                    </p>
                  </div>
                </div>
                <div className="course-card__progress" aria-label="Прогресс курса: 25 процентов">
                  <span className="course-card__segments" aria-hidden="true">
                  </span>
                  <span className="course-card__progress-value">
                    {"25%"}
                    <img className="course-card__progress-icon" src="/assets/2260790625b53b95.svg" width="20" height="20" alt="" />
                  </span>
                </div>
              </div>
              <div className="course-card__actions">
                <Button as="a" href="/features/main/lesson-completed-continue.html" className="course-card__start">
                  {"Продолжить обучение"}
                </Button>
                <a className="course-card__passport" href="/features/main/course-passport-continue.html">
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
                <div className="course-card__metric" aria-label="7 дней учёбы">
                  <div className="course-card__metric-score">
                    <img className="course-card__laurel-pair" src="/assets/e29d2a7971007e3c.svg" width="91" height="45" alt="" />
                    <strong>
                      {"7"}
                    </strong>
                  </div>
                  <span className="course-card__metric-label">
                    {"дней"}
                    <br />
                    {"учёбы"}
                  </span>
                </div>
                <div className="course-card__gauge" role="progressbar" aria-label="Прогресс по курсу" aria-valuenow="36" aria-valuemin="0" aria-valuemax="100">
                  <svg className="course-card__gauge-ring" viewBox="0 0 177 177" role="img" aria-label="Активные сегменты прогресса">
                    <g fill="none" stroke="white" strokeWidth="3.4" strokeLinecap="round" opacity=".2">
                      <path d="M88.50 18.50 L88.50 7.50" />
<path d="M94.87 18.79 L95.87 7.84" />
<path d="M101.18 19.66 L103.17 8.84" />
<path d="M107.39 21.10 L110.35 10.50" />
<path d="M113.44 23.09 L117.36 12.81" />
<path d="M119.28 25.63 L124.12 15.75" />
<path d="M124.87 28.69 L130.59 19.29" />
<path d="M130.16 32.25 L136.71 23.41" />
<path d="M135.10 36.27 L142.42 28.06" />
<path d="M139.66 40.72 L147.70 33.21" />
<path d="M143.79 45.57 L152.48 38.83" />
<path d="M147.47 50.78 L156.73 44.85" />
<path d="M150.65 56.30 L160.42 51.23" />
<path d="M153.32 62.08 L163.51 57.93" />
<path d="M155.46 68.08 L165.98 64.88" />
<path d="M157.04 74.26 L167.81 72.02" />
<path d="M158.05 80.55 L168.98 79.30" />
<path d="M158.48 86.91 L169.48 86.66" />
<path d="M158.34 93.28 L169.31 94.03" />
<path d="M157.61 99.61 L168.47 101.35" />
<path d="M156.32 105.85 L166.97 108.57" />
<path d="M154.46 111.94 L164.82 115.63" />
<path d="M152.05 117.84 L162.04 122.45" />
<path d="M149.12 123.50 L158.65 129.00" />
<path d="M145.69 128.87 L154.67 135.21" />
<path d="M141.78 133.90 L150.15 141.04" />
<path d="M137.43 138.56 L145.12 146.42" />
<path d="M132.68 142.80 L139.62 151.33" />
<path d="M127.56 146.59 L133.69 155.72" />
<path d="M122.11 149.90 L127.39 159.55" />
<path d="M116.39 152.70 L120.77 162.79" />
<path d="M110.43 154.97 L113.88 165.42" />
<path d="M104.30 156.69 L106.78 167.41" />
<path d="M98.03 157.85 L99.53 168.75" />
<path d="M91.69 158.43 L92.19 169.42" />
<path d="M85.31 158.43 L84.81 169.42" />
<path d="M78.97 157.85 L77.47 168.75" />
<path d="M72.70 156.69 L70.22 167.41" />
<path d="M66.57 154.97 L63.12 165.42" />
<path d="M60.61 152.70 L56.23 162.79" />
<path d="M54.89 149.90 L49.61 159.55" />
<path d="M49.44 146.59 L43.31 155.72" />
<path d="M44.32 142.80 L37.38 151.33" />
<path d="M39.57 138.56 L31.88 146.42" />
<path d="M35.22 133.90 L26.85 141.04" />
<path d="M31.31 128.87 L22.33 135.21" />
<path d="M27.88 123.50 L18.35 129.00" />
<path d="M24.95 117.84 L14.96 122.45" />
<path d="M22.54 111.94 L12.18 115.63" />
<path d="M20.68 105.85 L10.03 108.57" />
<path d="M19.39 99.61 L8.53 101.35" />
<path d="M18.66 93.28 L7.69 94.03" />
<path d="M18.52 86.91 L7.52 86.66" />
<path d="M18.95 80.55 L8.02 79.30" />
<path d="M19.96 74.26 L9.19 72.02" />
<path d="M21.54 68.08 L11.02 64.88" />
<path d="M23.68 62.08 L13.49 57.93" />
<path d="M26.35 56.30 L16.58 51.23" />
<path d="M29.53 50.78 L20.27 44.85" />
<path d="M33.21 45.57 L24.52 38.83" />
<path d="M37.34 40.72 L29.30 33.21" />
<path d="M41.90 36.27 L34.58 28.06" />
<path d="M46.84 32.25 L40.29 23.41" />
<path d="M52.13 28.69 L46.41 19.29" />
<path d="M57.72 25.63 L52.88 15.75" />
<path d="M63.56 23.09 L59.64 12.81" />
<path d="M69.61 21.10 L66.65 10.50" />
<path d="M75.82 19.66 L73.83 8.84" />
<path d="M82.13 18.79 L81.13 7.84" />





































































                    </g>
                    <g fill="none" stroke="white" strokeWidth="3.4" strokeLinecap="round">
                      <path d="M150.65 56.30 L160.42 51.23" />
<path d="M153.32 62.08 L163.51 57.93" />
<path d="M155.46 68.08 L165.98 64.88" />
<path d="M157.04 74.26 L167.81 72.02" />
<path d="M158.05 80.55 L168.98 79.30" />
<path d="M158.48 86.91 L169.48 86.66" />
<path d="M158.34 93.28 L169.31 94.03" />
<path d="M157.61 99.61 L168.47 101.35" />
<path d="M156.32 105.85 L166.97 108.57" />
<path d="M154.46 111.94 L164.82 115.63" />
<path d="M72.70 156.69 L70.22 167.41" />
<path d="M66.57 154.97 L63.12 165.42" />
<path d="M60.61 152.70 L56.23 162.79" />
<path d="M54.89 149.90 L49.61 159.55" />
<path d="M49.44 146.59 L43.31 155.72" />
<path d="M44.32 142.80 L37.38 151.33" />
<path d="M39.57 138.56 L31.88 146.42" />
<path d="M26.35 56.30 L16.58 51.23" />
<path d="M29.53 50.78 L20.27 44.85" />
<path d="M33.21 45.57 L24.52 38.83" />
<path d="M37.34 40.72 L29.30 33.21" />
<path d="M41.90 36.27 L34.58 28.06" />
<path d="M46.84 32.25 L40.29 23.41" />
<path d="M52.13 28.69 L46.41 19.29" />
<path d="M57.72 25.63 L52.88 15.75" />
<path d="M63.56 23.09 L59.64 12.81" />
<path d="M69.61 21.10 L66.65 10.50" />
<path d="M75.82 19.66 L73.83 8.84" />
<path d="M82.13 18.79 L81.13 7.84" />





























                    </g>
                  </svg>
                  <div className="course-card__gauge-value">
                    <strong>
                      {"36"}
                    </strong>
                    <span>
                      {"из 100 %"}
                    </span>
                  </div>
                </div>
                <div className="course-card__metric" aria-label="Текущая оценка: 4,5">
                  <div className="course-card__metric-score">
                    <img className="course-card__laurel-pair" src="/assets/e29d2a7971007e3c.svg" width="91" height="45" alt="" />
                    <strong>
                      {"4,5"}
                    </strong>
                  </div>
                  <span className="course-card__metric-label">
                    {"текущая"}
                    <br />
                    {"оценка"}
                  </span>
                </div>
              </div>
              <div className="course-card__rewards">
                <button className="course-card__reward" type="button" aria-label="Неделя силы">
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M8.2 1.2c.4 2.4-1.6 3.2-1.6 5.2-.7-.5-1.2-1.3-1.2-2.1C3.9 5.8 3 7.4 3 9.2a5 5 0 0 0 10 0c0-2.5-1.6-4.1-2.3-5.2-.2 1.2-.8 1.9-1.4 2.2.3-2.1-.1-3.6-1.1-5z" />

                  </svg>
                  <span>
                    {"«Неделя силы»"}
                  </span>
                </button>
                <button className="course-card__reward course-card__reward--improve" type="button" aria-label="Улучшить текущую оценку">
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M8.2 1.2c.4 2.4-1.6 3.2-1.6 5.2-.7-.5-1.2-1.3-1.2-2.1C3.9 5.8 3 7.4 3 9.2a5 5 0 0 0 10 0c0-2.5-1.6-4.1-2.3-5.2-.2 1.2-.8 1.9-1.4 2.2.3-2.1-.1-3.6-1.1-5z" />

                  </svg>
                  <span>
                    {"Улучшить "}
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="m6 3 4 5-4 5" strokeLinecap="round" strokeLinejoin="round" />

                    </svg>
                  </span>
                </button>
              </div>
            </section>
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
              <button className="recommendations-section__all" type="button">
                {"все программы"}
              </button>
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
