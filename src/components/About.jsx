const FEATURES = [
  {
    title: 'Гарантия на все узлы',
    desc: 'Собственный сертифицированный техцентр и склад оригинальных запчастей.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
      />
    ),
  },
  {
    title: 'Выдача за 2 часа',
    desc: 'Все автомобили прошли предпродажную подготовку и готовы к выезду с ПТС.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
  },
  {
    title: '15 банков-партнеров',
    desc: 'Одобрение по двум документам без скрытых комиссий и навязанных услуг.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
      />
    ),
  },
  {
    title: 'Подарки при покупке',
    desc: 'Комплект зимней резины, КАСКО или защитная оклейка кузова на выбор.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
  },
]

export default function About() {
  return (
    <section
      id="about"
      className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="text-brand-accent font-semibold text-sm uppercase tracking-wider">
          Почему выбирают нас
        </span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-ink mt-1">
          Сервис премиального уровня
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className="bg-brand-card border border-brand-soft p-6 rounded-2xl hover:border-brand-accent/50 transition-colors shadow-sm"
          >
            <div className="w-12 h-12 rounded-xl bg-brand-accent/10 text-brand-accent flex items-center justify-center mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {f.icon}
              </svg>
            </div>
            <h3 className="font-semibold text-lg text-brand-ink mb-2">
              {f.title}
            </h3>
            <p className="text-sm text-brand-muted">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
