import { useTranslation } from 'react-i18next'
import { Quote, Star } from 'lucide-react'

export const Testimonial = () => {
  const { t } = useTranslation()

  return (
    <section className="section bg-secondary text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-white rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <Quote className="w-12 h-12 text-primary mx-auto mb-6" />

          <div className="flex items-center justify-center gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-primary text-primary" />
            ))}
          </div>

          <blockquote className="text-2xl md:text-3xl font-medium leading-relaxed mb-8">
            "{t('testimonial.quote')}"
          </blockquote>

          <footer className="text-gray-300 font-medium">
            — {t('testimonial.author')}
          </footer>
        </div>
      </div>
    </section>
  )
}
