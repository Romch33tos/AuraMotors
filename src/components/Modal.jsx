import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { formatPhone, validateName, validatePhone } from '../utils/phone.js'

export default function Modal({ isOpen, title, onClose, onSubmitSuccess }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [errors, setErrors] = useState({ name: '', phone: '' })
  const nameRef = useRef(null)
  const phoneRef = useRef(null)

  useEffect(() => {
    if (!isOpen) {
      setName('')
      setPhone('')
      setErrors({ name: '', phone: '' })
      return
    }
    const onEsc = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onEsc)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onEsc)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    const nameErr = validateName(name)
    const phoneErr = validatePhone(phone)
    setErrors({ name: nameErr, phone: phoneErr })

    if (nameErr) {
      nameRef.current?.focus()
      return
    }
    if (phoneErr) {
      phoneRef.current?.focus()
      return
    }

    onSubmitSuccess(title)
    onClose()
  }

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="bg-brand-card border border-brand-soft rounded-2xl max-w-md w-full p-6 sm:p-8 relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-brand-ink p-1"
          aria-label="Закрыть"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <span className="text-brand-accent text-xs font-semibold uppercase tracking-wider">
          Онлайн-заявка
        </span>
        <h3 className="font-display font-bold text-2xl text-brand-ink mt-1 mb-2">
          {title || 'Записаться на тест-драйв'}
        </h3>
        <p className="text-sm text-brand-muted mb-6">
          Заполните форму, чтобы забронировать удобное время визита или
          зафиксировать цену.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label className="block text-xs text-brand-muted mb-1">
              Ваше имя
            </label>
            <input
              ref={nameRef}
              type="text"
              name="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                if (errors.name) setErrors((p) => ({ ...p, name: '' }))
              }}
              placeholder="Роман"
              autoFocus
              className={`w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-brand-ink placeholder-slate-400 focus:outline-none focus:border-brand-accent transition-colors ${
                errors.name ? 'field-error' : ''
              }`}
            />
            <p className={`error-text ${errors.name ? 'show' : ''}`}>
              {errors.name}
            </p>
          </div>

          <div>
            <label className="block text-xs text-brand-muted mb-1">
              Телефон
            </label>
            <input
              ref={phoneRef}
              type="tel"
              name="phone"
              value={phone}
              onChange={(e) => {
                setPhone(formatPhone(e.target.value))
                if (errors.phone) setErrors((p) => ({ ...p, phone: '' }))
              }}
              placeholder="+7 (999) 000-00-00"
              className={`w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-brand-ink placeholder-slate-400 focus:outline-none focus:border-brand-accent transition-colors ${
                errors.phone ? 'field-error' : ''
              }`}
            />
            <p className={`error-text ${errors.phone ? 'show' : ''}`}>
              {errors.phone}
            </p>
          </div>

          <button
            type="submit"
            className="w-full bg-brand-accent hover:bg-brand-accentHover text-white font-semibold py-3.5 rounded-xl transition-colors mt-2"
          >
            Отправить заявку
          </button>
        </form>
      </div>
    </div>,
    document.body
  )
}
