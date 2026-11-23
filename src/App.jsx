import classroom from './assets/hero.jpg'
import iclLogo from './assets/icl.png'
import tatneftLogo from './assets/tatneft.png'
import { lecturer } from './data/lecturer.js'
import CourseCatalog from './components/CourseCatalog.jsx'
import LecturerProfile from './components/LecturerProfile.jsx'
import './styles.css'

// Каждый href совпадает с id секции, поэтому переходами управляет браузер.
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
            <img src={classroom} alt="Преподаватель проводит занятие в аудитории" className="hero__image" width="434" height="289" />
          </div>
          <div className="hero__content">
            <h1 id="hero-title">Наши лекторы — признанные специалисты в своих областях, готовые делиться опытом и знаниями.</h1>
            <a className="primary-button hero__link" href="#lecturers">Найти лектора</a>
          </div>
        </section>

        <section className="section-frame about" id="about" aria-labelledby="about-title">
          <h2 className="section-heading" id="about-title">О нас</h2>
          <p>
            Наша учебная платформа соединяет компании, образовательные учреждения и НКО
            с профессиональными лекторами, спикерами и тренерами. Мы упрощаем процесс
            подбора, бронирования и организации лекций, помогая находить экспертов,
            которые не просто делятся знаниями, но и вдохновляют аудиторию.
          </p>
        </section>

        <section className="section-frame partners" id="partners" aria-labelledby="partners-title">
          <h2 className="section-heading" id="partners-title">Партнёры</h2>
          <div className="partner-grid">
            <article className="partner">
              <a className="partner__brand" href="https://icl.ru/" target="_blank" rel="noreferrer">
                <img src={iclLogo} alt="ICL" width="148" height="93" />
                <span aria-hidden="true">↗</span>
              </a>
              <p>ICL — высокотехнологичная, динамично развивающаяся группа компаний, входящая в число крупнейших ИТ-компаний России, предоставляющая весь спектр ИТ-услуг, проектов, решений и продуктов. Компания была основана в 1991 году на базе завода ЭВМ Казанским производственным объединением вычислительных систем (КПО ВС).</p>
            </article>
            <article className="partner">
              <a className="partner__brand" href="https://www.tatneft.ru/" target="_blank" rel="noreferrer">
                <img src={tatneftLogo} alt="Татнефть" width="222" height="93" />
                <span aria-hidden="true">↗</span>
              </a>
              <p>«Татнефть» — одна из крупнейших российских вертикально-интегрированных компаний, в составе которой динамично развиваются нефтегазодобыча, нефтепереработка, нефтегазохимия, сеть АЗС, композитный кластер, электроэнергетика, разработка и производство оборудования для нефтегазовой отрасли и блок сервисных структур.</p>
            </article>
          </div>
        </section>

        <LecturerProfile lecturer={lecturer} />
        <CourseCatalog courses={lecturer.courses} />

        <section className="section-frame tariffs" aria-labelledby="tariffs-title">
          <h2 id="tariffs-title">Форматы занятий и тарифы</h2>
          <p>Лекции проходят онлайн или очно.</p>
          <ul className="tariff-list">
            {lecturer.tariffs.map((tariff) => (
              <li key={tariff.title}>
                <span>{tariff.title}</span>
                <strong>{tariff.price.toLocaleString('ru-RU')} ₽</strong>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <p>Учебная платформа · Лабораторная работа №2</p>
        </div>
      </footer>
    </div>
  )
}

export default App
