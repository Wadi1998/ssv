import defaultContent from '../data/content.json'

const STORAGE_KEY = 'ssbv_content'

const getStoredContent = () => {
  if (typeof window === 'undefined') return defaultContent
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : defaultContent
  } catch (error) {
    console.error('Failed to load content from localStorage:', error)
    return defaultContent
  }
}

const saveContent = (content) => {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content))
  } catch (error) {
    console.error('Failed to save content to localStorage:', error)
  }
}

export const contentService = {
  getAll: () => getStoredContent(),

  getBusiness: () => getStoredContent().business,

  updateBusiness: (business) => {
    const content = getStoredContent()
    const updated = { ...content, business: { ...content.business, ...business } }
    saveContent(updated)
    return updated.business
  },

  getServices: () => getStoredContent().services,

  updateServices: (services) => {
    const content = getStoredContent()
    const updated = { ...content, services }
    saveContent(updated)
    return updated.services
  },

  getWhyChoose: () => getStoredContent().whyChoose,

  updateWhyChoose: (whyChoose) => {
    const content = getStoredContent()
    const updated = { ...content, whyChoose }
    saveContent(updated)
    return updated.whyChoose
  },

  getFaq: () => getStoredContent().faq,

  updateFaq: (faq) => {
    const content = getStoredContent()
    const updated = { ...content, faq }
    saveContent(updated)
    return updated.faq
  },

  getServiceDetails: () => getStoredContent().serviceDetails,

  updateServiceDetails: (serviceDetails) => {
    const content = getStoredContent()
    const updated = { ...content, serviceDetails }
    saveContent(updated)
    return updated.serviceDetails
  },

  reset: () => {
    saveContent(defaultContent)
    return defaultContent
  },
}
