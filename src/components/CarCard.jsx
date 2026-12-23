import { formatPrice } from '../data/cars.js'

export default function CarCard({ car, onBook, onTestDrive }) {
  const driveLabel =
    car.drive === 'awd'
      ? 'Полный привод'
      : car.drive === 'rwd'
      ? 'Задний привод'
      : 'Передний привод'

  return (
    <div className="bg-brand-card border border-brand-soft rounded-2xl overflow-hidden flex flex-col justify-between group hover:border-brand-accent/60 transition-all duration-300 shadow-sm">
      <div>
        <div className="relative h-52 overflow-hidden bg-slate-100">
          <img
            src={car.image}
            alt={car.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              e.target.style.display = 'none'
            }}
          />
          <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-brand-ink text-xs font-medium px-3 py-1 rounded-full border border-brand-soft">
            {car.badge}
          </span>
        </div>
        <div className="p-6">
          <div className="flex justify-between items-start gap-2 mb-2">
            <h3 className="font-display font-bold text-xl text-brand-ink">
              {car.name}
            </h3>
            <span className="text-xs text-brand-muted bg-slate-100 px-2 py-1 rounded">
              {car.year} г.
            </span>
          </div>
          <div className="flex flex-wrap gap-2 text-xs text-brand-muted mb-5">
            <span className="bg-slate-100 px-2.5 py-1 rounded-md border border-brand-soft">
              {car.engine}
            </span>
            <span className="bg-slate-100 px-2.5 py-1 rounded-md border border-brand-soft">
              {car.power}
            </span>
            <span className="bg-slate-100 px-2.5 py-1 rounded-md border border-brand-soft">
              {driveLabel}
            </span>
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-4 border-t border-brand-soft">
        <div className="mb-4">
          <span className="text-xs text-slate-400 line-through block">
            {formatPrice(car.oldPrice)}
          </span>
          <span className="font-display font-extrabold text-2xl text-brand-ink">
            {formatPrice(car.price)}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            onClick={() => onBook(car.name)}
            className="bg-brand-accent hover:bg-brand-accentHover text-white text-xs font-semibold py-3 px-3 rounded-xl transition-colors"
          >
            Забронировать
          </button>
          <button
            onClick={() => onTestDrive(car.name)}
            className="bg-slate-100 hover:bg-slate-200 text-brand-ink text-xs font-semibold py-3 px-3 rounded-xl border border-brand-soft transition-colors"
          >
            Тест-драйв
          </button>
        </div>
      </div>
    </div>
  )
}
