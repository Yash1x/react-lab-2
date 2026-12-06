import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

export default function LecturerModal({ lecturer, photo, onClose, triggerRef }) {
  const closeButtonRef = useRef(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const trigger = triggerRef.current
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus({ preventScroll: true })

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      trigger?.focus({ preventScroll: true })
    }
  }, [onClose, triggerRef])

  return createPortal(
    <div className="lecturer-modal" onClick={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <div className="lecturer-modal__window" role="dialog" aria-modal="true" aria-labelledby="lecturer-modal-title">
        <button ref={closeButtonRef} type="button" className="lecturer-modal__close" aria-label="Закрыть" onClick={onClose}>
          ×
        </button>
        <div className="lecturer-modal__header">
          <img className="lecturer-modal__photo" src={photo} alt={lecturer.name} width="299" height="504" />
          <h2 id="lecturer-modal-title">{lecturer.name}</h2>
        </div>
        <dl className="lecturer-facts lecturer-modal__facts">
          <div><dt>Образование</dt><dd>{lecturer.education}</dd></div>
          <div><dt>Стаж</dt><dd>{lecturer.experience}</dd></div>
          <div><dt>Учёная степень</dt><dd>{lecturer.degree}</dd></div>
        </dl>
        <h3>Дисциплины</h3>
        <ul className="lecturer-modal__courses">
          {lecturer.courses.map(({ title }) => <li key={title}>{title}</li>)}
        </ul>
        <h3>Тарифы</h3>
        <ul className="tariff-list">
          {lecturer.tariffs.map(({ title, price }) => (
            <li key={title}><span>{title}</span><strong>{price.toLocaleString('ru-RU')} ₽</strong></li>
          ))}
        </ul>
      </div>
    </div>,
    document.getElementById('modal-root'),
  )
}
