import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react'
import { useContent } from '../hooks/useContent'

export const Contact = () => {
  const { t } = useTranslation()
  const { business } = useContent()

  return (
    <section className="section bg-white" id="contact">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('contact.title')}
            </h2>
            <p className="text-lg text-gray-600 mb-10">
              {t('contact.subtitle')}
            </p>

            <div className="space-y-6">
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(business.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-5 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{t('contact.address')}</h3>
                  <p className="text-gray-600">{business.address}</p>
                </div>
              </a>

              <a
                href={`tel:${business.phone.replace(/\s/g, '')}`}
                className="flex items-start gap-4 p-5 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{t('contact.phone')}</h3>
                  <p className="text-gray-600">{business.phone}</p>
                </div>
              </a>

              <a
                href={`mailto:${business.email}`}
                className="flex items-start gap-4 p-5 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{t('contact.email')}</h3>
                  <p className="text-gray-600">{business.email}</p>
                </div>
              </a>

              <div className="flex items-start gap-4 p-5 rounded-xl bg-gray-50">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{t('contact.hours')}</h3>
                  <p className="text-gray-600 font-medium">{t('contact.appointmentOnly')}</p>
                  <p className="text-gray-600">{business.hours.weekdays}</p>
                  <p className="text-gray-600">{business.hours.weekend}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 md:p-10 border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {t('contact.cta')}
            </h3>
            <p className="text-gray-600 mb-6">
              Remplissez le formulaire en ligne et nous vous recontactons rapidement pour convenir d'un rendez-vous.
            </p>
            <Link to="/quote" className="btn-primary w-full sm:w-auto gap-2 group">
              {t('contact.cta')}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                <span className="font-medium text-gray-700">TVA :</span> {business.vat}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
