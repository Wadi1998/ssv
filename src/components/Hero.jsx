import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight, Phone, Truck, FileText } from 'lucide-react'
import { useContent } from '../hooks/useContent'

export const Hero = () => {
  const { t } = useTranslation()
  const { business } = useContent()

  return (
    <section className="relative min-h-[600px] md:min-h-[700px] flex items-center text-white overflow-hidden bg-secondary">
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(214,40,40,0.15),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(255,255,255,0.05),transparent_40%)]"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(17,24,39,0.95)_0%,rgba(17,24,39,0.85)_50%,rgba(17,24,39,0.6)_100%)]" aria-hidden="true" />

      <div className="container-custom relative z-10 py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="text-primary font-semibold tracking-wide uppercase text-sm mb-4">
            Garage indépendant — Oudenburg
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Bienvenue chez S&S Bv
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed">
            Votre partenaire en entretien automobile et camions légers dans Oudenburg. Une entreprise passionnée par qualité et satisfaction client.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Link to="/vehicles" className="btn-primary w-full sm:w-auto text-base gap-2 group">
              <Truck className="w-5 h-5" />
              Voir mon offre
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/quote" className="btn-primary w-full sm:w-auto text-base gap-2 group">
              <FileText className="w-5 h-5" />
              Créer un devis
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 text-sm text-gray-300">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              {t('contact.appointmentOnly')}
            </span>
            <a
              href={`tel:${business.phone.replace(/\s/g, '')}`}
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Phone className="w-4 h-4" />
              {business.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}
