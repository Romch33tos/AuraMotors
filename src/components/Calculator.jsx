import { useMemo, useState } from 'react'
import { formatPrice } from '../data/cars.js'

const TRADEIN_STEPS = [
  {
    num: '01',
    title: 'Бесплатная диагностика',
    desc: 'Прозрачная оценка по 120 пунктам в присутствии владельца.',
  },
  {
    num: '02',
    title: 'В зачет первоначального взноса',
    desc: 'Ваш автомобиль может стать 100% первоначальным взносом по кредиту.',
  },
  {
    num: '03',
    title: 'Юридическая чистота',
    desc: 'Берем на себя снятие с учета в ГИБДД и полное оформление документов.',
  },
]

export default function Calculator({ onOpenModal }) {
  const [price, setPrice] = useState(4500000)
  const [downPercent, setDownPercent] = useState(30)
  const [term, setTerm] = useState(60)

  const { downAmount, monthlyPayment } = useMemo(() => {
    const down = Math.round(price * (downPercent / 100))
    const loan = price - down
    const monthlyRate = 0.049 / 12
    const payment = Math.round(
      (loan * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -term))
    )
    return { downAmount: down, monthlyPayment: payment }
  }, [price, downPercent, term])

  return (
    <section
      id="calculator"
      className="py-20 bg-slate-50 border-y border-brand-soft"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 bg-brand-card border border-brand-soft rounded-3xl p-6 sm:p-10 shadow-xl">
            <span className="text-brand-accent font-semibold text-xs uppercase tracking-wider">
              Финансовый сервис
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-brand-ink mt-1 mb-6">
              Рассчитайте комфортный платеж
            </h2>

            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-brand-muted">Стоимость автомобиля</span>
                  <span className="font-bold text-brand-ink text-base">
                    {formatPrice(price)}
                  </span>
                </div>
                <input
                  type="range"
                  min="2000000"
                  max="12000000"
                  step="100000"
                  value={price}
                  onChange={(e) => setPrice(parseInt(e.target.value, 10))}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-brand-muted">
                    Первоначальный взнос ({downPercent}%)
                  </span>
                  <span className="font-bold text-brand-ink text-base">
                    {formatPrice(downAmount)}
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="80"
                  step="5"
                  value={downPercent}
                  onChange={(e) => setDownPercent(parseInt(e.target.value, 10))}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-brand-muted">Срок кредитования</span>
                  <span className="font-bold text-brand-ink text-base">
                    {term} мес. ({Math.round(term / 12)} лет)
                  </span>
                </div>
                <input
                  type="range"
                  min="12"
                  max="84"
                  step="12"
                  value={term}
                  onChange={(e) => setTerm(parseInt(e.target.value, 10))}
                  className="w-full"
                />
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-brand-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs text-brand-muted block">
                  Ежемесячный платеж от:
                </span>
                <span className="font-display font-extrabold text-3xl text-brand-accent">
                  {formatPrice(monthlyPayment)}/мес
                </span>
              </div>
              <button
                onClick={() => onOpenModal('Одобрение кредита по расчету')}
                className="bg-brand-accent hover:bg-brand-accentHover text-white font-semibold px-6 py-3.5 rounded-xl transition-all"
              >
                Получить одобрение онлайн
              </button>
            </div>
          </div>

          <div id="tradein" className="lg:col-span-5 space-y-6">
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-brand-ink">
              Обменяйте ваш авто по программе Trade-In
            </h3>
            <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
              Оценим ваш текущий автомобиль за 30 минут по рыночной стоимости и
              предоставим дополнительную скидку на покупку нового.
            </p>
            <div className="space-y-4">
              {TRADEIN_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="flex items-start gap-4 bg-white p-4 rounded-xl border border-brand-soft shadow-sm"
                >
                  <div className="w-10 h-10 rounded-lg bg-brand-accent/10 text-brand-accent flex items-center justify-center shrink-0 font-bold">
                    {step.num}
                  </div>
                  <div>
                    <h4 className="font-semibold text-brand-ink text-sm">
                      {step.title}
                    </h4>
                    <p className="text-xs text-brand-muted mt-1">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => onOpenModal('Оценка авто по Trade-In')}
              className="w-full sm:w-auto border border-slate-300 hover:border-brand-accent text-brand-ink font-medium px-6 py-3 rounded-xl transition-colors"
            >
              Оценить свой автомобиль
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
