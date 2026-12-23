import { useState } from 'react'

export default function Header({ onOpenModal }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/85 backdrop-blur-md border-b border-brand-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-accent to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <svg
                className="w-6 h-6 text-white"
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
            <div>
              <span className="font-display font-extrabold text-xl tracking-wider text-brand-ink block leading-none">
                AURA
              </span>
              <span className="text-[10px] tracking-[0.25em] text-brand-muted uppercase block mt-0.5">
                Motors
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#catalog" className="hover:text-brand-accent transition-colors">
              Модельный ряд
            </a>
            <a href="#tradein" className="hover:text-brand-accent transition-colors">
              Трейд-ин
            </a>
            <a href="#calculator" className="hover:text-brand-accent transition-colors">
              Кредит 0.1%
            </a>
            <a href="#about" className="hover:text-brand-accent transition-colors">
              О салоне
            </a>
            <a href="#contacts" className="hover:text-brand-accent transition-colors">
              Контакты
            </a>
          </nav>

          <div className="hidden sm:flex items-center gap-5">
            <div className="text-right">
              <a
                href="tel:88002500707"
                className="text-sm font-semibold text-brand-ink hover:text-brand-accent transition-colors block"
              >
                8 800 250-07-07
              </a>
              <span className="text-xs text-emerald-600 flex items-center justify-end gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Открыто до 22:00
              </span>
            </div>
            <button
              onClick={() => onOpenModal('Обратный звонок')}
              className="bg-brand-accent/10 hover:bg-brand-accent/15 text-brand-accent text-sm font-medium px-4 py-2.5 rounded-lg border border-brand-accent/20 transition-all"
            >
              Заказать звонок
            </button>
          </div>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 text-slate-600 hover:text-brand-accent"
            aria-label="Меню"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-brand-soft px-4 pt-2 pb-6 space-y-3">
          <a
            href="#catalog"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-slate-600 hover:text-brand-accent font-medium"
          >
            Модельный ряд
          </a>
          <a
            href="#tradein"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-slate-600 hover:text-brand-accent font-medium"
          >
            Трейд-ин
          </a>
          <a
            href="#calculator"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-slate-600 hover:text-brand-accent font-medium"
          >
            Кредит 0.1%
          </a>
          <a
            href="#contacts"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-slate-600 hover:text-brand-accent font-medium"
          >
            Контакты
          </a>
          <div className="pt-3 border-t border-brand-soft flex flex-col gap-3">
            <a href="tel:88002500707" className="text-base font-bold text-brand-ink">
              8 800 250-07-07
            </a>
            <button
              onClick={() => {
                setMobileOpen(false)
                onOpenModal('Запись с мобильного')
              }}
              className="w-full bg-brand-accent hover:bg-brand-accentHover text-white py-2.5 rounded-lg font-medium"
            >
              Заказать звонок
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
