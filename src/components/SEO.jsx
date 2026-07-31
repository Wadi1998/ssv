import { useEffect } from 'react'

export const SEO = ({ title, description, lang = 'fr' }) => {
  useEffect(() => {
    document.title = title ? `${title} | S&S bv` : 'S&S bv - Garage à Oudenburg'

    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      metaDescription.setAttribute('content', description || '')
    }

    document.documentElement.lang = lang
  }, [title, description, lang])

  return null
}
