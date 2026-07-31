import { useState, useEffect, useCallback } from 'react'
import { contentService } from '../services/contentService'

export const useContent = () => {
  const [content, setContent] = useState(contentService.getAll())

  const refresh = useCallback(() => {
    setContent(contentService.getAll())
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const updateBusiness = useCallback((business) => {
    contentService.updateBusiness(business)
    refresh()
  }, [refresh])

  const updateServices = useCallback((services) => {
    contentService.updateServices(services)
    refresh()
  }, [refresh])

  const updateWhyChoose = useCallback((whyChoose) => {
    contentService.updateWhyChoose(whyChoose)
    refresh()
  }, [refresh])

  const updateFaq = useCallback((faq) => {
    contentService.updateFaq(faq)
    refresh()
  }, [refresh])

  const updateServiceDetails = useCallback((serviceDetails) => {
    contentService.updateServiceDetails(serviceDetails)
    refresh()
  }, [refresh])

  const reset = useCallback(() => {
    contentService.reset()
    refresh()
  }, [refresh])

  return {
    content,
    business: content.business,
    services: content.services,
    whyChoose: content.whyChoose,
    faq: content.faq,
    serviceDetails: content.serviceDetails,
    updateBusiness,
    updateServices,
    updateWhyChoose,
    updateFaq,
    updateServiceDetails,
    reset,
    refresh,
  }
}
