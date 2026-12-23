export default function FilterBar({ filters, onChange, onApply }) {
  return (
    <section className="relative z-20 -mt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-brand-card border border-brand-soft rounded-2xl p-6 shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div>
            <label className="block text-xs font-medium text-brand-muted uppercase tracking-wider mb-2">
              Тип кузова
            </label>
            <select
              value={filters.body}
              onChange={(e) => onChange({ ...filters, body: e.target.value })}
              className="w-full bg-white border border-slate-300 text-brand-ink rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors"
            >
              <option value="all">Все типы кузова</option>
              <option value="suv">Кроссоверы и SUV</option>
              <option value="sedan">Бизнес-седаны</option>
              <option value="electric">Электромобили / Гибриды</option>
              <option value="coupe">Купе / Спорткары</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-brand-muted uppercase tracking-wider mb-2">
              Привод
            </label>
            <select
              value={filters.drive}
              onChange={(e) => onChange({ ...filters, drive: e.target.value })}
              className="w-full bg-white border border-slate-300 text-brand-ink rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors"
            >
              <option value="all">Любой привод</option>
              <option value="awd">Полный (4WD / AWD)</option>
              <option value="rwd">Задний (RWD)</option>
              <option value="fwd">Передний (FWD)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-brand-muted uppercase tracking-wider mb-2">
              Бюджет до
            </label>
            <select
              value={filters.price}
              onChange={(e) => onChange({ ...filters, price: e.target.value })}
              className="w-full bg-white border border-slate-300 text-brand-ink rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors"
            >
              <option value="99999999">Без ограничений</option>
              <option value="3500000">До 3 500 000 ₽</option>
              <option value="5000000">До 5 000 000 ₽</option>
              <option value="8000000">До 8 000 000 ₽</option>
              <option value="12000000">До 12 000 000 ₽</option>
            </select>
          </div>

          <button
            onClick={onApply}
            className="w-full bg-brand-accent hover:bg-brand-accentHover text-white font-semibold py-3 px-6 rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <span>Показать авто</span>
          </button>
        </div>
      </div>
    </section>
  )
}
