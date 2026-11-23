import { useState } from 'react'
import localPhoto from '../assets/petrov.jpg'

const cloudPhoto = 'https://storage.yandexcloud.net/rpilab2/lecturers/petrov.jpg'

export default function LecturerProfile({ lecturer }) {
  // Сначала запрашиваем фото из облака. При ошибке браузер покажет копию из проекта.
  const [photo, setPhoto] = useState(cloudPhoto)

  return (
    <section className="section-frame lecturer-section" id="lecturers" aria-labelledby="lecturer-title">
      <h2 className="section-heading" id="lecturer-title">Лекторы</h2>
      <div className="lecturer-overview">
        <img
          className="lecturer-photo"
          src={photo}
          alt={lecturer.name}
          width="299"
          height="504"
          onError={() => setPhoto(localPhoto)}
        />
        <div>
          <h3>{lecturer.name}</h3>
          <dl className="lecturer-facts">
            <div><dt>Образование</dt><dd>{lecturer.education}</dd></div>
            <div><dt>Стаж</dt><dd>{lecturer.experience}</dd></div>
            <div><dt>Учёная степень</dt><dd>{lecturer.degree}</dd></div>
          </dl>
          <a className="primary-button" href="#program">Посмотреть программу</a>
        </div>
      </div>
    </section>
  )
}
