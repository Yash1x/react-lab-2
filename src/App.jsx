import classroom from './assets/classroom.jpg'
import portraitGrid from './assets/lecturers-grid.png'
import tatneftLogo from './assets/tatneft-logo.svg'
import { lecturer } from './data/lecturer.js'
import CourseCatalog from './components/CourseCatalog.jsx'
import BookingForm from './components/BookingForm.jsx'
import './styles.css'

const navigation = [
  { label: 'Главная', href: '#home' },
  { label: 'Партнёры', href: '#partners' },
  { label: 'О нас', href: '#about' },
  { label: 'Лекторы', href: '#lecturers' },
]

function App() {
  return (
    <div className="site" id="home">
      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="#home" aria-label="Учебная платформа — на главную">
            <span className="wordmark__icon" aria-hidden="true">У</span>
            <span>Учебная платформа</span>
          </a>
          <nav className="main-nav" aria-label="Главная навигация">
            {navigation.map(({ label, href }) => <a href={href} key={href}>{label}</a>)}
          </nav>
        </div>
      </header>

      <main>
        <section className="hero section-frame" aria-labelledby="hero-title">
          <div className="hero__image-wrap">
            <img src={classroom} alt="Преподаватель проводит занятие в аудитории" className="hero__image" />
          </div>
          <div className="hero__content">
            <p className="eyebrow">Знания, которые работают</p>
            <h1 id="hero-title">Наши лекторы — признанные специалисты в своих областях, готовые делиться опытом и знаниями.</h1>
            <a className="hero__link" href="#lecturers">Найти лектора <span aria-hidden="true">↗</span></a>
          </div>
        </section>

        <section className="section-frame about" id="about" aria-labelledby="about-title">
          <div className="section-heading">О нас</div>
          <h2 id="about-title">
            Наша учебная платформа соединяет компании, образовательные учреждения и НКО
            с профессиональными лекторами, спикерами и тренерами. Мы упрощаем процесс
            подбора, бронирования и организации лекций, помогая находить экспертов,
            которые не просто делятся знаниями, но и вдохновляют аудиторию.
          </h2>
        </section>

        <section className="section-frame partners" id="partners" aria-labelledby="partners-title">
          <div className="section-heading">Партнёры</div>
          <h2 className="sr-only" id="partners-title">Наши партнёры</h2>
          <div className="partner-grid">
            <article className="partner">
              <a className="partner__brand partner__brand--icl" href="https://icl.ru/" target="_blank" rel="noreferrer" aria-label="Сайт ICL">ICL <span aria-hidden="true">↗</span></a>
              <p>ICL — высокотехнологичная, динамично развивающаяся группа компаний, входящая в число крупнейших ИТ-компаний России, предоставляющая весь спектр ИТ-услуг, проектов, решений и продуктов. Компания была основана в 1991 году на базе завода ЭВМ Казанским производственным объединением вычислительных систем (КПО ВС).</p>
            </article>
            <article className="partner">
              <a className="partner__brand partner__brand--tatneft" href="https://www.tatneft.ru/" target="_blank" rel="noreferrer" aria-label="Сайт Татнефти"><img src={tatneftLogo} alt="Татнефть" /> <span aria-hidden="true">↗</span></a>
              <p>«Татнефть» — одна из крупнейших российских вертикально-интегрированных компаний, в составе которой динамично развиваются нефтегазодобыча, нефтепереработка, нефтегазохимия, сеть АЗС, композитный кластер, электроэнергетика, разработка и производство оборудования для нефтегазовой отрасли и блок сервисных структур.</p>
            </article>
          </div>
        </section>

        <section className="section-frame lecturer-section" id="lecturers" aria-labelledby="lecturer-title">
          <div className="section-heading">Лекторы · вариант 1</div>
          <div className="lecturer-overview">
            <div className="lecturer-photo" role="img" aria-label="Портрет Дмитрия Сергеевича Петрова">
              <img src={portraitGrid} alt="" aria-hidden="true" />
            </div>
            <div className="lecturer-overview__content">
              <p className="eyebrow">Преподаватель информатики и программирования</p>
              <h2 id="lecturer-title">{lecturer.name}</h2>
              <p className="lecturer-overview__lead">От базовых принципов Computer Science до алгоритмов и анализа данных — с объяснениями и практикой на каждом занятии.</p>
              <dl className="lecturer-facts">
                <div><dt>Образование</dt><dd>{lecturer.education}</dd></div>
                <div><dt>Стаж</dt><dd>{lecturer.experience}</dd></div>
                <div><dt>Учёная степень</dt><dd>{lecturer.degree}</dd></div>
              </dl>
              <a className="primary-button" href="#program">Посмотреть программу <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <CourseCatalog courses={lecturer.courses} />

        <section className="section-frame process" aria-labelledby="process-title">
          <div className="section-heading">Как проходит обучение</div>
          <h2 id="process-title">От выбора темы до первого занятия</h2>
          <ol className="process-list">
            <li><span>01</span><strong>Выберите курс</strong><p>Изучите программу и найдите темы, которые вам нужны.</p></li>
            <li><span>02</span><strong>Определите формат</strong><p>Укажите онлайн или очную встречу и подходящий тариф.</p></li>
            <li><span>03</span><strong>Оставьте заявку</strong><p>В учебной версии форма покажет подтверждение без отправки данных.</p></li>
          </ol>
        </section>

        <BookingForm lecturer={lecturer} />
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <p>Учебная платформа · Лабораторная работа №2</p>
          <p>Фото аудитории: <a href="https://commons.wikimedia.org/wiki/File:Classroom_instruction.jpg" target="_blank" rel="noreferrer">Meekers / Wikimedia Commons</a>, CC BY-SA 4.0</p>
        </div>
      </footer>
    </div>
  )
}

export default App
