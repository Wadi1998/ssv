import { useTranslation } from 'react-i18next'
import { Car, UserCheck, BadgeEuro } from 'lucide-react'
import { useContent } from '../hooks/useContent'

const iconMap = {
  Car,
  UserCheck,
  BadgeEuro,
}

export const WhyChoose = () => {
  const { t } = useTranslation()
  const { whyChoose } = useContent()

  return (
    <section className="section bg-white" id="why-choose">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('whyChoose.title')}
          </h2>
          <p className="text-lg text-gray-600">
            {t('whyChoose.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {whyChoose.map((item) => {
            const Icon = iconMap[item.icon] || Car
            return (
              <div
                key={item.id}
                className="group p-8 rounded-2xl bg-white border border-gray-100 hover:border-primary/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-7 h-7 text-primary group-hover:text-primary-dark transition-colors" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {t(item.titleKey)}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {t(item.descriptionKey)}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
