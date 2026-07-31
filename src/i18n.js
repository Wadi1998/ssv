import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { translationsService } from './services/translationsService'

const resources = translationsService.getAll()

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: Object.fromEntries(
      Object.entries(resources).map(([lang, translations]) => [lang, { translation: translations }])
    ),
    fallbackLng: 'fr',
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
    interpolation: {
      escapeValue: false,
    },
  })

export const reloadTranslations = () => {
  const updated = translationsService.getAll()
  for (const [lang, translations] of Object.entries(updated)) {
    i18n.addResourceBundle(lang, 'translation', translations, true, true)
  }
}

export default i18n
