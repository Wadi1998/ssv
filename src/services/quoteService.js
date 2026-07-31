const STORAGE_KEY = 'ssbv_quotes'

const defaultQuotes = [
  {
    id: 'example-1',
    name: 'Jean Dupont',
    phone: '0471 12 34 56',
    email: 'jean.dupont@example.com',
    serviceType: 'Entretien',
    vehicleInfo: 'VW Golf 7, 2018, 85 000 km',
    message: 'Je souhaite un devis pour un petit entretien avec vidange.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
  },
  {
    id: 'example-2',
    name: 'Marie Martin',
    phone: '0472 98 76 54',
    email: 'marie.martin@example.com',
    serviceType: 'Réparation',
    vehicleInfo: 'Renault Clio 4, 2016',
    message: 'Bruits suspects au niveau des freins avant. Merci de me contacter.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  },
  {
    id: 'example-3',
    name: 'Pierre Leroy',
    phone: '0473 45 67 89',
    email: 'pierre.leroy@example.com',
    serviceType: 'Achat camionnette',
    vehicleInfo: 'Recherche un utilitaire type VW Crafter L3H3',
    message: "Je cherche un véhicule pour mon activité de plomberie. Budget environ 20 000 €.",
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
]

const getStoredQuotes = () => {
  if (typeof window === 'undefined') return defaultQuotes
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : defaultQuotes
  } catch (error) {
    console.error('Failed to load quotes:', error)
    return defaultQuotes
  }
}

const saveQuotes = (quotes) => {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(quotes))
  } catch (error) {
    console.error('Failed to save quotes:', error)
  }
}

export const quoteService = {
  getAll: () => getStoredQuotes(),

  create: (quote) => {
    const quotes = getStoredQuotes()
    const newQuote = {
      ...quote,
      id: String(Date.now()),
      createdAt: new Date().toISOString(),
    }
    const updated = [newQuote, ...quotes]
    saveQuotes(updated)
    return newQuote
  },

  delete: (id) => {
    const quotes = getStoredQuotes()
    const updated = quotes.filter((quote) => quote.id !== id)
    saveQuotes(updated)
    return updated
  },

  reset: () => {
    saveQuotes([])
    return []
  },
}
