import defaultVehicles from '../data/vehicles.json'

const STORAGE_KEY = 'ssbv_vehicles'

const getStoredVehicles = () => {
  if (typeof window === 'undefined') return defaultVehicles
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : defaultVehicles
  } catch (error) {
    console.error('Failed to load vehicles from localStorage:', error)
    return defaultVehicles
  }
}

const saveVehicles = (vehicles) => {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(vehicles))
  } catch (error) {
    console.error('Failed to save vehicles to localStorage:', error)
  }
}

export const vehicleService = {
  getAll: () => getStoredVehicles(),

  getById: (id) => {
    const vehicles = getStoredVehicles()
    return vehicles.find((vehicle) => vehicle.id === id) || null
  },

  getFeatured: (limit = 4) => {
    const vehicles = getStoredVehicles()
    return vehicles.filter((vehicle) => vehicle.featured).slice(0, limit)
  },

  create: (vehicle) => {
    const vehicles = getStoredVehicles()
    const newVehicle = {
      ...vehicle,
      id: vehicle.id || String(Date.now()),
      featured: vehicle.featured ?? true,
    }
    const updated = [...vehicles, newVehicle]
    saveVehicles(updated)
    return newVehicle
  },

  update: (id, updates) => {
    const vehicles = getStoredVehicles()
    const updated = vehicles.map((vehicle) =>
      vehicle.id === id ? { ...vehicle, ...updates } : vehicle
    )
    saveVehicles(updated)
    return updated.find((vehicle) => vehicle.id === id)
  },

  delete: (id) => {
    const vehicles = getStoredVehicles()
    const updated = vehicles.filter((vehicle) => vehicle.id !== id)
    saveVehicles(updated)
    return updated
  },

  reset: () => {
    saveVehicles(defaultVehicles)
    return defaultVehicles
  },
}
