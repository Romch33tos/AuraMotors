import { useMemo, useState } from 'react'
import { carsData } from '../data/cars.js'
import FilterBar from './FilterBar.jsx'
import CarCard from './CarCard.jsx'

const TABS = [
  { key: 'all', label: 'Все модели' },
  { key: 'suv', label: 'Кроссоверы' },
  { key: 'sedan', label: 'Седаны' },
  { key: 'electric', label: 'Электро и Гибриды' },
  { key: 'coupe', label: 'Купе / Спорт' },
]

const DEFAULT_FILTERS = {
  body: 'all',
  drive: 'all',
  price: '99999999',
}

export default function Catalog({ onOpenModal }) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [appliedFilters, setAppliedFilters] = useState(DEFAULT_FILTERS)

  const visibleCars = useMemo(() => {
    return carsData.filter((car) => {
      const matchCategory =
        activeCategory === 'all' || car.category === activeCategory
      const matchBody =
        appliedFilters.body === 'all' || car.category === appliedFilters.body
      const matchDrive =
        appliedFilters.drive === 'all' || car.drive === appliedFilters.drive
      const matchPrice = car.price <= parseInt(appliedFilters.price, 10)
      return matchCategory && matchBody && matchDrive && matchPrice
    })
  }, [activeCategory, appliedFilters])

  const handleApply = () => {
    setAppliedFilters({ ...filters })
    setActiveCategory('all')
    requestAnimationFrame(() => {
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })
    })
  }

  const handleReset = () => {
    setFilters(DEFAULT_FILTERS)
    setAppliedFilters(DEFAULT_FILTERS)
    setActiveCategory('all')
  }

  return (
    <>
      <FilterBar
        filters={filters}
        onChange={setFilters}
        onApply={handleApply}
      />

      <section
        id="catalog"
        className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-brand-accent font-semibold text-sm uppercase tracking-wider">
              Актуальный склад
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-ink mt-1">
              Автомобили в наличии
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {TABS.map((tab) => {
              const isActive = activeCategory === tab.key
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveCategory(tab.key)}
                  className={
                    isActive
                      ? 'px-4 py-2 rounded-lg text-sm font-medium bg-brand-accent text-white transition-all'
                      : 'px-4 py-2 rounded-lg text-sm font-medium bg-brand-card text-slate-600 hover:text-brand-ink border border-brand-soft transition-all'
                  }
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {visibleCars.length === 0 ? (
          <div className="text-center py-16 bg-brand-card rounded-2xl border border-brand-soft">
            <p className="text-brand-muted text-lg mb-4">
              По выбранным параметрам автомобилей не найдено.
            </p>
            <button
              onClick={handleReset}
              className="text-brand-accent hover:underline font-medium"
            >
              Сбросить фильтры
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleCars.map((car) => (
              <CarCard
                key={car.id}
                car={car}
                onBook={(name) => onOpenModal(`Бронь: ${name}`)}
                onTestDrive={(name) => onOpenModal(`Тест-драйв: ${name}`)}
              />
            ))}
          </div>
        )}
      </section>
    </>
  )
}
