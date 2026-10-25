import { useState } from 'react'

function CourseCatalog({ courses }) {
  const [activeId, setActiveId] = useState(courses[0].id)
  const [query, setQuery] = useState('')
  const activeCourse = courses.find((course) => course.id === activeId)
  const filteredTopics = activeCourse.topics.filter((topic) => topic.toLocaleLowerCase('ru').includes(query.toLocaleLowerCase('ru').trim()))

  function selectCourse(id) {
    setActiveId(id)
    setQuery('')
  }

  return (
    <section className="section-frame catalog" id="program" aria-labelledby="program-title">
      <div className="section-heading">Программа лекций</div>
      <div className="catalog__intro">
        <div>
          <h2 id="program-title">Три направления — одна понятная программа</h2>
          <p>Выберите дисциплину, чтобы увидеть все темы из задания.</p>
        </div>
        <span className="catalog__count">{courses.reduce((sum, course) => sum + course.topics.length, 0)} тем</span>
      </div>

      <div className="catalog__tabs" role="group" aria-label="Дисциплины">
        {courses.map((course) => (
          <button
            key={course.id}
            className={activeId === course.id ? 'catalog__tab catalog__tab--active' : 'catalog__tab'}
            type="button"
            aria-pressed={activeId === course.id}
            onClick={() => selectCourse(course.id)}
          >
            {course.title}
          </button>
        ))}
      </div>

      <div className="catalog__body">
        <div className="catalog__body-heading">
          <div><h3>{activeCourse.title}</h3><p>{activeCourse.description}</p></div>
          <label className="catalog__search">
            <span>Найти тему</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="Например, графы" />
          </label>
        </div>
        {filteredTopics.length > 0 ? (
          <ol className="topic-list">
            {filteredTopics.map((topic) => <li key={topic}>{topic}</li>)}
          </ol>
        ) : <p className="catalog__empty">В этой дисциплине такой темы нет. Попробуйте другой запрос.</p>}
      </div>
    </section>
  )
}

export default CourseCatalog
