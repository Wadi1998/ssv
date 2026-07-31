import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight } from 'lucide-react'
import { Hero } from '../components/Hero'
import { WhyChoose } from '../components/WhyChoose'
import { Services } from '../components/Services'
import { VehicleCard } from '../components/VehicleCard'
import { Testimonial } from '../components/Testimonial'
import { FAQ } from '../components/FAQ'
import { Contact } from '../components/Contact'
import { SEO } from '../components/SEO'
import { useVehicles } from '../hooks/useVehicles'

export const Home = () => {
  const { t, i18n } = useTranslation()
  const { vehicles, isLoading } = useVehicles()
  const featuredVehicles = vehicles.filter((v) => v.featured).slice(0, 4)

  return (
    <>
      <SEO title="Accueil" description={t('hero.subtitle')} lang={i18n.language} />
      <main>
        <Hero />
        <WhyChoose />
        <Services />

        <section className="section bg-white" id="featured-vehicles">
          <div className="container-custom">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                  {t('vehicles.title')}
                </h2>
                <p className="text-lg text-gray-600">
                  {t('vehicles.subtitle')}
                </p>
              </div>
              <Link
                to="/vehicles"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors group"
              >
                {t('vehicles.viewAll')}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="bg-gray-100 rounded-2xl aspect-[4/5] animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                {featuredVehicles.map((vehicle) => (
                  <VehicleCard key={vehicle.id} vehicle={vehicle} />
                ))}
              </div>
            )}
          </div>
        </section>

        <Testimonial />
        <FAQ />
        <Contact />
      </main>
    </>
  )
}
