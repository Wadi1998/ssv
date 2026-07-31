import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Gauge, Fuel, Calendar, ArrowRight, Truck } from 'lucide-react'

export const VehicleCard = ({ vehicle }) => {
  const { t, i18n } = useTranslation()

  const formatPrice = (price) => {
    return new Intl.NumberFormat(i18n.language === 'nl' ? 'nl-BE' : i18n.language === 'de' ? 'de-DE' : i18n.language === 'en' ? 'en-US' : 'fr-BE', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    }).format(price)
  }

  const formatNumber = (number) => {
    return new Intl.NumberFormat(i18n.language === 'nl' ? 'nl-BE' : i18n.language === 'de' ? 'de-DE' : i18n.language === 'en' ? 'en-US' : 'fr-BE').format(number)
  }

  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
      <div className="relative aspect-[16/10] bg-gray-100 overflow-hidden">
        {vehicle.image ? (
          <img
            src={vehicle.image}
            alt={vehicle.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.nextSibling.style.display = 'flex'
            }}
          />
        ) : null}
        <div
          className={`absolute inset-0 items-center justify-center bg-gray-200 ${vehicle.image ? 'hidden' : 'flex'}`}
        >
          <Truck className="w-16 h-16 text-gray-400" />
        </div>
        <div className="absolute top-3 right-3 bg-primary text-white text-sm font-semibold px-3 py-1 rounded-full shadow-md">
          {formatPrice(vehicle.price)}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {vehicle.title}
        </h3>
        {vehicle.subtitle && (
          <p className="text-sm text-gray-500 mb-4 line-clamp-1">{vehicle.subtitle}</p>
        )}

        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Gauge className="w-4 h-4 text-primary" />
            <span>{formatNumber(vehicle.mileage)} km</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Fuel className="w-4 h-4 text-primary" />
            <span>{vehicle.fuel}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4 text-primary" />
            <span>{vehicle.year}</span>
          </div>
        </div>

        <Link
          to={`/vehicles/${vehicle.id}`}
          className="mt-auto inline-flex items-center justify-center gap-2 w-full py-3 px-4 border-2 border-primary text-primary font-medium rounded-xl hover:bg-primary hover:text-white transition-colors group/link"
        >
          {t('vehicles.details')}
          <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
        </Link>
      </div>
    </article>
  )
}
