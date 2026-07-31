import { useState, useEffect, useCallback } from 'react'
import { vehicleService } from '../services/vehicleService'

export const useVehicles = () => {
  const [vehicles, setVehicles] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadVehicles = () => {
      const data = vehicleService.getAll()
      setVehicles(data)
      setIsLoading(false)
    }
    loadVehicles()
  }, [])

  const refresh = useCallback(() => {
    setVehicles(vehicleService.getAll())
  }, [])

  const createVehicle = useCallback((vehicle) => {
    const created = vehicleService.create(vehicle)
    refresh()
    return created
  }, [refresh])

  const updateVehicle = useCallback((id, updates) => {
    const updated = vehicleService.update(id, updates)
    refresh()
    return updated
  }, [refresh])

  const deleteVehicle = useCallback((id) => {
    vehicleService.delete(id)
    refresh()
  }, [refresh])

  const resetVehicles = useCallback(() => {
    vehicleService.reset()
    refresh()
  }, [refresh])

  return {
    vehicles,
    isLoading,
    refresh,
    createVehicle,
    updateVehicle,
    deleteVehicle,
    resetVehicles,
  }
}
