import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Wrench, ClipboardCheck, Truck, CheckCircle, ArrowRight, Phone } from 'lucide-react'
import { SEO } from '../components/SEO'
import { useContent } from '../hooks/useContent'

const iconMap = {
  Wrench,
  ClipboardCheck,
  Truck,
}

export const ServicesPage = () => {
  const { t } = useTranslation()
  const { services, serviceDetails } = useContent()

  return (
    <>
      <SEO title={t('nav.services')} description={t('services.subtitle')} lang="fr" />
      <main>
        <section className="bg-secondary py-16 md:py-24">
          <div className="container-custom text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t('services.title')}
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              {t('services.subtitle')}
            </p>
          </div>
        </section>

        <section className="section bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {services.map((service) => {
                const Icon = iconMap[service.icon] || Wrench
                return (
                  <div
                    key={service.id}
                    className="bg-gray-50 rounded-2xl p-8 text-center border border-gray-100 hover:shadow-lg transition-shadow"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {t(service.titleKey)}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {t(service.descriptionKey)}
                    </p>
                  </div>
                )
              })}
            </div>

            <div className="space-y-12">
              {serviceDetails.map((service, index) => (
                <div
                  key={service.id}
                  className={`flex flex-col lg:flex-row gap-8 lg:gap-16 items-center ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  <div className="lg:w-1/2">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                      {service.title}
                    </h2>
                    <p className="text-gray-600 leading-relaxed mb-6">
                      Nos experts prennent en charge votre véhicule avec professionnalisme et transparence.
                    </p>
                    <ul className="space-y-3">
                      {service.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="lg:w-1/2 w-full">
                    <div className="bg-gray-100 rounded-2xl aspect-video flex items-center justify-center border border-gray-200">
                      <Wrench className="w-16 h-16 text-gray-300" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-secondary text-white">
          <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Prêt à prendre rendez-vous ?
            </h2>
            <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto">
              Contactez-nous dès maintenant pour un devis gratuit ou pour planifier l'entretien de votre véhicule.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/quote" className="btn-primary gap-2 group">
                {t('hero.ctaQuote')}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href={`tel:${business.phone.replace(/\s/g, '')}`}
                className="btn-outline-white gap-2"
              >
                <Phone className="w-5 h-5" />
                {business.phone}
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
