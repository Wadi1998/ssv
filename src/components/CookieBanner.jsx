import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

const CONSENT_KEY = 'ssbv_cookie_consent'

export const CookieBanner = () => {
  const { t } = useTranslation()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const consent = window.localStorage.getItem(CONSENT_KEY)
    if (!consent) {
      setIsVisible(true)
    }
  }, [])

  const accept = () => {
    window.localStorage.setItem(CONSENT_KEY, 'true')
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg"
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
    >
      <div className="container-custom py-4 md:py-5">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-sm text-gray-600 leading-relaxed max-w-3xl">
            {t('cookieBanner.message')}
          </p>
          <button
            onClick={accept}
            className="btn-primary text-sm shrink-0"
          >
            {t('cookieBanner.accept')}
          </button>
        </div>
      </div>
    </div>
  )
}
