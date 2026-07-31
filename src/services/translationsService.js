import fr from '../locales/fr.json'
import nl from '../locales/nl.json'
import de from '../locales/de.json'
import en from '../locales/en.json'

const STORAGE_KEY = 'ssbv_translations'

const defaultResources = { fr, nl, de, en }

const getStoredTranslations = () => {
  if (typeof window === 'undefined') return {}
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : {}
  } catch (error) {
    console.error('Failed to load translations:', error)
    return {}
  }
}

const saveTranslations = (translations) => {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(translations))
  } catch (error) {
    console.error('Failed to save translations:', error)
  }
}

export const translationsService = {
  getAll: () => {
    const stored = getStoredTranslations()
    const result = {}
    for (const lang of Object.keys(defaultResources)) {
      result[lang] = mergeDeep(defaultResources[lang], stored[lang] || {})
    }
    return result
  },

  getCustom: () => getStoredTranslations(),

  updateFaq: (faqItems) => {
    const translations = getStoredTranslations()
    for (const lang of Object.keys(defaultResources)) {
      translations[lang] = translations[lang] || {}
      translations[lang].faq = translations[lang].faq || { items: {} }
      for (const item of faqItems) {
        translations[lang].faq.items[item.key] = {
          question: item.question,
          answer: item.answer,
        }
      }
    }
    saveTranslations(translations)
    return translations
  },
}

function mergeDeep(target, source) {
  const output = { ...target }
  if (isObject(target) && isObject(source)) {
    for (const key of Object.keys(source)) {
      if (isObject(source[key])) {
        if (!(key in target)) {
          output[key] = source[key]
        } else {
          output[key] = mergeDeep(target[key], source[key])
        }
      } else {
        output[key] = source[key]
      }
    }
  }
  return output
}

function isObject(item) {
  return item && typeof item === 'object' && !Array.isArray(item)
}
