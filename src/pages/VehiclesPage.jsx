import { useTranslation } from 'react-i18next'
import { SEO } from '../components/SEO'
import { VehicleList } from '../components/VehicleList'
import { useVehicles } from '../hooks/useVehicles'

export const VehiclesPage = () => {
  const { t } = useTranslation()
  const { vehicles, isLoading } = useVehicles()

  return (
    <>
      <SEO title={t('nav.vehicles')} description={t('vehicles.subtitle')} lang="fr" />
      <main>
        <section className="bg-secondary py-16 md:py-24">
          <div className="container-custom text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t('nav.vehicles')}
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              {t('vehicles.subtitle')}
            </p>
          </div>
        </section>

        {isLoading ? (
          <section className="section bg-white">
            <div className="container-custom">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="bg-gray-100 rounded-2xl aspect-[4/5] animate-pulse" />
                ))}
              </div>
            </div>
          </section>
        ) : (
          <VehicleList vehicles={vehicles} />
        )}
      </main>
    </>
  )
}
