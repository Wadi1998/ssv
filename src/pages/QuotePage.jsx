import { useTranslation } from 'react-i18next'
import { Clock, Phone, Mail } from 'lucide-react'
import { SEO } from '../components/SEO'
import { QuoteForm } from '../components/QuoteForm'
import { useContent } from '../hooks/useContent'

export const QuotePage = () => {
  const { t } = useTranslation()
  const { business } = useContent()

  return (
    <>
      <SEO title={t('nav.quote')} description={t('quote.subtitle')} lang="fr" />
      <main>
        <section className="bg-secondary py-16 md:py-24">
          <div className="container-custom text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t('quote.title')}
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              {t('quote.subtitle')}
            </p>
          </div>
        </section>

        <section className="section bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
              <div className="lg:col-span-2">
                <div className="bg-gray-50 rounded-2xl p-6 md:p-10 border border-gray-100">
                  <QuoteForm />
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-secondary rounded-2xl p-6 text-white">
                  <h3 className="text-xl font-semibold mb-4">Besoin d'aide ?</h3>
                  <p className="text-gray-200 mb-6">
                    Appelez-nous directement pour une question urgente ou pour prendre rendez-vous.
                  </p>
                  <a
                    href={`tel:${business.phone.replace(/\s/g, '')}`}
                    className="flex items-center gap-3 text-white hover:text-primary transition-colors mb-4"
                  >
                    <Phone className="w-5 h-5" />
                    <span className="font-medium">{business.phone}</span>
                  </a>
                  <a
                    href={`mailto:${business.email}`}
                    className="flex items-center gap-3 text-white hover:text-primary transition-colors"
                  >
                    <Mail className="w-5 h-5" />
                    <span className="font-medium">{business.email}</span>
                  </a>
                </div>

                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6 text-primary-dark" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">{t('contact.hours')}</h3>
                      <p className="text-gray-600 text-sm">{t('contact.appointmentOnly')}</p>
                      <p className="text-gray-600 text-sm">{business.hours.weekdays}</p>
                      <p className="text-gray-600 text-sm">{business.hours.weekend}</p>
                    </div>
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
