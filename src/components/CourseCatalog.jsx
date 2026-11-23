export default function CourseCatalog({ courses }) {
  return (
    <section className="section-frame catalog" id="program" aria-labelledby="program-title">
      <h2 id="program-title">Программа лекций</h2>
      {/* Браузер сам раскрывает и сворачивает список по нажатию на summary. */}
      {courses.map((course) => (
        <details key={course.title} className="course">
          <summary>{course.title}</summary>
          <p>{course.description}</p>
          <ol className="topic-list">
            {course.topics.map((topic) => <li key={topic}>{topic}</li>)}
          </ol>
        </details>
      ))}
    </section>
  )
}
