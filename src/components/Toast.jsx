import { useEffect, useState } from 'react'

export default function Toast({ message, visible, onHide }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    if (!visible) return
    setMounted(true)
    const timer = setTimeout(() => {
      setMounted(false)
      onHide?.()
    }, 4000)
    return () => clearTimeout(timer)
  }, [visible, onHide])

  const show = visible && mounted

  return (
    <div
      className={`fixed bottom-5 right-5 z-50 transform transition-all duration-300 bg-brand-card border border-brand-soft text-brand-ink px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 ${
        show
          ? 'translate-y-0 opacity-100'
          : 'translate-y-24 opacity-0 pointer-events-none'
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>
      <div>
        <h4 className="font-semibold text-sm">Заявка принята!</h4>
        <p className="text-xs text-brand-muted">
          {message ||
            'Персональный менеджер свяжется с вами в течение 10 минут.'}
        </p>
      </div>
    </div>
  )
}
