export default function Hero({ onOpenModal }) {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="images/hero.jpg"
          alt="Шоурум AURA MOTORS"
          className="w-full h-full object-cover object-center opacity-55 scale-105"
          onError={(e) => {
            e.target.style.display = 'none'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-100 via-slate-100/85 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-100 via-transparent to-slate-100/60"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 md:py-20">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-accent/10 border border-brand-accent/30 text-brand-accent text-xs font-semibold tracking-wide uppercase mb-6">
            <span>Спецпредложение месяца</span>
            <span className="w-1 h-1 rounded-full bg-brand-accent"></span>
            <span>Выгода до 450 000 ₽</span>
          </div>

          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-brand-ink leading-[1.1] tracking-tight mb-6">
            Автомобили нового поколения{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-blue-700">
              в наличии
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-xl">
            Официальный дилерский центр. Полная предпродажная подготовка, официальная
            гарантия до 5 лет, честный Трейд-ин и оформление сделки за 1 день.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href="#catalog"
              className="inline-flex items-center justify-center gap-2 bg-brand-accent hover:bg-brand-accentHover text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-blue-500/25 transition-all hover:-translate-y-0.5"
            >
              <span>Выбрать автомобиль</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <button
              onClick={() => onOpenModal('Запись на тест-драйв')}
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-brand-ink font-semibold px-8 py-4 rounded-xl border border-brand-soft shadow-sm transition-all"
            >
              <svg
                className="w-5 h-5 text-brand-accent"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>Пройти тест-драйв</span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-8 border-t border-brand-soft">
            <div>
              <div className="font-display font-bold text-2xl sm:text-3xl text-brand-ink">
                140+
              </div>
              <div className="text-xs sm:text-sm text-brand-muted mt-1">
                Авто с ПТС в салоне
              </div>
            </div>
            <div>
              <div className="font-display font-bold text-2xl sm:text-3xl text-brand-ink">
                от 0.1%
              </div>
              <div className="text-xs sm:text-sm text-brand-muted mt-1">
                Ставка по автокредиту
              </div>
            </div>
            <div>
              <div className="font-display font-bold text-2xl sm:text-3xl text-brand-ink">
                5 лет
              </div>
              <div className="text-xs sm:text-sm text-brand-muted mt-1">
                Гарантия и сервис
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
