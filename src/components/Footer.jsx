import { useRef, useState } from 'react'
import { formatPhone, validateName, validatePhone } from '../utils/phone.js'

export default function Footer({ onSubmitSuccess }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [errors, setErrors] = useState({ name: '', phone: '' })
  const nameRef = useRef(null)
  const phoneRef = useRef(null)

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

    onSubmitSuccess('Запрос прайс-листа')
    setName('')
    setPhone('')
    setErrors({ name: '', phone: '' })
  }

  return (
    <footer
      id="contacts"
      className="bg-brand-card border-t border-brand-soft pt-16 pb-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-brand-soft">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-brand-accent flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <span className="font-display font-extrabold text-xl tracking-wider text-brand-ink">
                AURA MOTORS
              </span>
            </div>
            <p className="text-sm text-brand-muted max-w-sm">
              Официальный автосалон новых автомобилей и автомобилей с пробегом.
              Индивидуальный подход к каждому клиенту.
            </p>
            <div className="pt-2 space-y-2 text-sm text-slate-600">
              <p className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-brand-accent"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>г. Кемерово, проспект Советский, 73, офис 2230</span>
              </p>
              <p className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-brand-accent"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <a href="tel:88002500707" className="hover:text-brand-accent">
                  8 800 250-07-07
                </a>
              </p>
              <p className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-brand-accent"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>Ежедневно с 09:00 до 22:00</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-50 border border-brand-soft rounded-2xl p-6 sm:p-8">
            <h3 className="font-display font-bold text-xl text-brand-ink mb-2">
              Остались вопросы или нужен подбор?
            </h3>
            <p className="text-sm text-brand-muted mb-6">
              Оставьте контакты — мы пришлем актуальный прайс-лист с закрытыми
              скидками в WhatsApp или Telegram.
            </p>
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4"
              noValidate
            >
              <div>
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
                  className={`w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-brand-ink placeholder-slate-400 focus:outline-none focus:border-brand-accent transition-colors ${
                    errors.name ? 'field-error' : ''
                  }`}
                />
                <p className={`error-text ${errors.name ? 'show' : ''}`}>
                  {errors.name}
                </p>
              </div>
              <div>
                <input
                  ref={phoneRef}
                  type="tel"
                  name="phone"
                  value={phone}
                  onChange={(e) => {
                    setPhone(formatPhone(e.target.value))
                    if (errors.phone) setErrors((p) => ({ ...p, phone: '' }))
                  }}
                  placeholder="+7 (___) ___-__-__"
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
                className="bg-brand-accent hover:bg-brand-accentHover text-white font-semibold py-3 px-6 rounded-xl transition-colors"
              >
                Получить прайс
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>
            © 2026 AURA MOTORS. Все права защищены. Информация на сайте не
            является публичной офертой.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-brand-accent">
              Политика конфиденциальности
            </a>
            <a href="#" className="hover:text-brand-accent">
              Условия кредитования
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
