import { useParams, Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft, Gauge, Fuel, Calendar, CheckCircle, Phone, Mail, Truck } from 'lucide-react'
import { SEO } from '../components/SEO'
import { useVehicles } from '../hooks/useVehicles'
import { useContent } from '../hooks/useContent'

export const VehicleDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { t, i18n } = useTranslation()
  const { vehicles, isLoading } = useVehicles()
  const { business } = useContent()

  const vehicle = vehicles.find((v) => v.id === id)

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

  if (isLoading) {
    return (
      <main className="section bg-white">
        <div className="container-custom">
          <div className="bg-gray-100 rounded-2xl aspect-[21/9] animate-pulse" />
        </div>
      </main>
    )
  }

  if (!vehicle) {
    return (
      <main className="section bg-white">
        <div className="container-custom text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{t('notFound.title')}</h1>
          <p className="text-gray-600 mb-8">{t('vehicles.noResults')}</p>
          <button onClick={() => navigate('/vehicles')} className="btn-primary">
            {t('vehicles.viewAll')}
          </button>
        </div>
      </main>
    )
  }

  return (
    <>
      <SEO title={vehicle.title} description={vehicle.description} lang="fr" />
      <main>
        <section className="bg-secondary py-12 md:py-16">
          <div className="container-custom">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-4"
            >
              <ArrowLeft className="w-5 h-5" />
              Retour
            </button>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              {vehicle.title}
            </h1>
          </div>
        </section>

        <section className="section bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
              <div className="space-y-6">
                <div className="bg-gray-100 rounded-2xl aspect-[4/3] flex items-center justify-center overflow-hidden border border-gray-200">
                  {vehicle.image ? (
                    <img
                      src={vehicle.image}
                      alt={vehicle.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none'
                        e.target.nextSibling.style.display = 'flex'
                      }}
                    />
                  ) : null}
                  <div className={`absolute inset-0 items-center justify-center ${vehicle.image ? 'hidden' : 'flex'}`}>
                    <Truck className="w-24 h-24 text-gray-300" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-gray-50 rounded-xl p-4 text-center border border-gray-100">
                    <Gauge className="w-6 h-6 text-primary mx-auto mb-2" />
                    <p className="text-sm text-gray-500">{t('vehicles.mileage')}</p>
                    <p className="font-semibold text-gray-900">{formatNumber(vehicle.mileage)} km</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4 text-center border border-gray-100">
                    <Fuel className="w-6 h-6 text-primary mx-auto mb-2" />
                    <p className="text-sm text-gray-500">{t('vehicles.fuel')}</p>
                    <p className="font-semibold text-gray-900">{vehicle.fuel}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4 text-center border border-gray-100">
                    <Calendar className="w-6 h-6 text-primary mx-auto mb-2" />
                    <p className="text-sm text-gray-500">{t('vehicles.year')}</p>
                    <p className="font-semibold text-gray-900">{vehicle.year}</p>
                  </div>
                </div>
              </div>

              <div>
                <div className="bg-primary/10 rounded-2xl p-6 mb-6 inline-block">
                  <p className="text-sm text-primary-dark font-medium uppercase tracking-wide">Prix</p>
                  <p className="text-4xl font-bold text-primary-dark">{formatPrice(vehicle.price)}</p>
                </div>

                {vehicle.subtitle && (
                  <p className="text-lg text-gray-600 mb-6">{vehicle.subtitle}</p>
                )}

                <div className="prose prose-gray max-w-none mb-8">
                  <p className="text-gray-700 leading-relaxed">{vehicle.description}</p>
                </div>

                {vehicle.features && vehicle.features.length > 0 && (
                  <div className="mb-8">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Caractéristiques</h3>
                    <ul className="space-y-3">
                      {vehicle.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {t('vehicles.contactForMore')}
                  </h3>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <a
                      href={`tel:${business.phone.replace(/\s/g, '')}`}
                      className="btn-primary gap-2 flex-1 justify-center"
                    >
                      <Phone className="w-5 h-5" />
                      {business.phone}
                    </a>
                    <Link
                      to="/quote"
                      className="btn-primary gap-2 flex-1 justify-center"
                    >
                      <Mail className="w-5 h-5" />
                      {t('hero.ctaQuote')}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
