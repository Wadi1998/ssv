import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft } from 'lucide-react'
import { SEO } from '../components/SEO'

export const NotFound = () => {
  const { t } = useTranslation()

  return (
    <>
      <SEO title={t('notFound.title')} description={t('notFound.description')} lang="fr" />
      <main className="min-h-[70vh] flex items-center justify-center bg-gray-50">
        <div className="container-custom text-center">
          <p className="text-8xl font-bold text-primary/20 mb-4">404</p>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('notFound.title')}
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
            {t('notFound.description')}
          </p>
          <Link to="/" className="btn-primary gap-2 inline-flex">
            <ArrowLeft className="w-5 h-5" />
            {t('notFound.back')}
          </Link>
        </div>
      </main>
    </>
  )
}
