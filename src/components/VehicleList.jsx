import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Search, SlidersHorizontal } from 'lucide-react'
import { VehicleCard } from './VehicleCard'

export const VehicleList = ({ vehicles, showFilters = true, title, subtitle }) => {
  const { t } = useTranslation()
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('default')
  const [fuelFilter, setFuelFilter] = useState('all')

  const fuelTypes = useMemo(() => {
    const fuels = new Set(vehicles.map((v) => v.fuel))
    return ['all', ...Array.from(fuels)]
  }, [vehicles])

  const filteredVehicles = useMemo(() => {
    let result = [...vehicles]

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase()
      result = result.filter(
        (v) =>
          v.title.toLowerCase().includes(term) ||
          (v.description && v.description.toLowerCase().includes(term)) ||
          v.fuel.toLowerCase().includes(term)
      )
    }

    if (fuelFilter !== 'all') {
      result = result.filter((v) => v.fuel === fuelFilter)
    }

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'mileage-asc':
        result.sort((a, b) => a.mileage - b.mileage)
        break
      case 'year-desc':
        result.sort((a, b) => b.year - a.year)
        break
      default:
        break
    }

    return result
  }, [vehicles, searchTerm, fuelFilter, sortBy])

  return (
    <section className="section bg-white" id="vehicles">
      <div className="container-custom">
        {(title || subtitle) && (
          <div className="text-center max-w-2xl mx-auto mb-12">
            {title && <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{title}</h2>}
            {subtitle && <p className="text-lg text-gray-600">{subtitle}</p>}
          </div>
        )}

        {showFilters && (
          <div className="bg-gray-50 rounded-2xl p-4 md:p-6 mb-10 border border-gray-100">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-grow">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder={t('vehicles.filter')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  aria-label={t('vehicles.filter')}
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative">
                  <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <select
                    value={fuelFilter}
                    onChange={(e) => setFuelFilter(e.target.value)}
                    className="w-full sm:w-44 pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none appearance-none bg-white cursor-pointer"
                    aria-label="Fuel type"
                  >
                    {fuelTypes.map((fuel) => (
                      <option key={fuel} value={fuel}>
                        {fuel === 'all' ? 'Carburant' : fuel}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full sm:w-48 px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none appearance-none bg-white cursor-pointer"
                    aria-label={t('vehicles.sort')}
                  >
                    <option value="default">{t('vehicles.sort')}</option>
                    <option value="price-asc">Prix croissant</option>
                    <option value="price-desc">Prix décroissant</option>
                    <option value="mileage-asc">Kilométrage croissant</option>
                    <option value="year-desc">Année récente</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {filteredVehicles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {filteredVehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-gray-50 rounded-2xl border border-gray-100">
            <p className="text-gray-500 text-lg">{t('vehicles.noResults')}</p>
          </div>
        )}
      </div>
    </section>
  )
}
