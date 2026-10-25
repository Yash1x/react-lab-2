import { useState } from 'react'

const rubles = new Intl.NumberFormat('ru-RU')

function BookingForm({ lecturer }) {
  const [tariffId, setTariffId] = useState(lecturer.tariffs[0].id)
  const [submitted, setSubmitted] = useState(false)
  const selectedTariff = lecturer.tariffs.find((tariff) => tariff.id === tariffId)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
    event.currentTarget.reset()
  }

  return (
    <section className="section-frame booking" id="booking" aria-labelledby="booking-title">
      <div className="section-heading">Тарифы и заявка</div>
      <div className="booking__intro">
        <h2 id="booking-title">Выберите формат обучения</h2>
        <p>Стоимость взята из материалов к варианту 1. Это учебный интерфейс: заявка не отправляется на сервер.</p>
      </div>
      <fieldset className="tariff-grid">
        <legend className="sr-only">Тариф</legend>
        {lecturer.tariffs.map((tariff) => (
          <label key={tariff.id} className={tariffId === tariff.id ? 'tariff tariff--selected' : 'tariff'}>
            <input type="radio" name="tariff" value={tariff.id} checked={tariffId === tariff.id} onChange={() => { setTariffId(tariff.id); setSubmitted(false) }} />
            <span className="tariff__title">{tariff.title}</span>
            <span className="tariff__detail">{tariff.detail}</span>
            <strong>{rubles.format(tariff.price)} ₽</strong>
          </label>
        ))}
      </fieldset>

      <form className="booking-form" onSubmit={handleSubmit} onChange={() => setSubmitted(false)}>
        <label>Ваше имя<input name="name" type="text" minLength="2" required autoComplete="name" placeholder="Как к вам обращаться" /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" placeholder="name@example.com" /></label>
        <label>Формат
          <select name="format" defaultValue="online">
            <option value="online">Онлайн</option>
            <option value="offline">Очно</option>
          </select>
        </label>
        <label>Интересующая дисциплина
          <select name="course" defaultValue={lecturer.courses[0].id}>
            {lecturer.courses.map((course) => <option key={course.id} value={course.id}>{course.title}</option>)}
          </select>
        </label>
        <button className="primary-button" type="submit">Оставить заявку <span aria-hidden="true">↗</span></button>
      </form>
      {submitted && <p className="booking__confirmation" role="status">Вы выбрали «{selectedTariff.title}». Поля заполнены корректно. В учебной версии данные никуда не отправляются.</p>}
    </section>
  )
}

export default BookingForm
