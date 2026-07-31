import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'
import { useContent } from '../hooks/useContent'
import { useQuotes } from '../hooks/useQuotes'

const initialFormState = {
  name: '',
  phone: '',
  email: '',
  serviceType: '',
  vehicleInfo: '',
  message: '',
}

export const QuoteForm = () => {
  const { t } = useTranslation()
  const { business } = useContent()
  const { createQuote } = useQuotes()
  const [formData, setFormData] = useState(initialFormState)
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const validate = () => {
    const newErrors = {}

    if (!formData.name.trim()) newErrors.name = t('quote.required')
    if (!formData.phone.trim()) newErrors.phone = t('quote.required')

    if (!formData.email.trim()) {
      newErrors.email = t('quote.required')
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t('quote.invalidEmail')
    }

    if (!formData.serviceType) newErrors.serviceType = t('quote.required')

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const subject = encodeURIComponent(`Demande de devis - ${formData.name}`)
    const body = encodeURIComponent(
      `Nom : ${formData.name}\n` +
        `Téléphone : ${formData.phone}\n` +
        `Email : ${formData.email}\n` +
        `Type de service : ${formData.serviceType}\n` +
        `Véhicule : ${formData.vehicleInfo || 'Non précisé'}\n\n` +
        `Message :\n${formData.message || 'Aucun message'}`
    )

    createQuote(formData)
    window.location.href = `mailto:${business.email}?subject=${subject}&body=${body}`
    setIsSubmitted(true)
    setFormData(initialFormState)
  }

  if (isSubmitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
        <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-green-800 mb-2">{t('quote.success')}</h3>
        <p className="text-green-700 mb-6">
          Votre application de messagerie devrait s'ouvrir avec votre demande pré-remplie.
        </p>
        <button
          onClick={() => setIsSubmitted(false)}
          className="text-primary font-medium hover:text-primary-dark underline"
        >
          Envoyer une autre demande
        </button>
      </div>
    )
  }

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-xl border bg-white transition-all outline-none focus:ring-2 focus:ring-primary/20 ${
      errors[field]
        ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
        : 'border-gray-200 focus:border-primary'
    }`

  const serviceTypes = ['maintenance', 'repair', 'inspection', 'van', 'other']

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">
            {t('quote.name')} <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={inputClass('name')}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <p id="name-error" className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" /> {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1.5">
            {t('quote.phone')} <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={inputClass('phone')}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" /> {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
          {t('quote.email')} <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={inputClass('email')}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <p id="email-error" className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
            <AlertCircle className="w-4 h-4" /> {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="serviceType" className="block text-sm font-medium text-gray-700 mb-1.5">
          {t('quote.serviceType')} <span className="text-red-500">*</span>
        </label>
        <select
          id="serviceType"
          name="serviceType"
          value={formData.serviceType}
          onChange={handleChange}
          className={inputClass('serviceType')}
          aria-invalid={!!errors.serviceType}
          aria-describedby={errors.serviceType ? 'serviceType-error' : undefined}
        >
          <option value="">{t('vehicles.filter')}</option>
          {serviceTypes.map((type) => (
            <option key={type} value={type}>
              {t(`quote.serviceTypes.${type}`)}
            </option>
          ))}
        </select>
        {errors.serviceType && (
          <p id="serviceType-error" className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
            <AlertCircle className="w-4 h-4" /> {errors.serviceType}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="vehicleInfo" className="block text-sm font-medium text-gray-700 mb-1.5">
          {t('quote.vehicleInfo')}
        </label>
        <input
          type="text"
          id="vehicleInfo"
          name="vehicleInfo"
          value={formData.vehicleInfo}
          onChange={handleChange}
          className={inputClass('vehicleInfo')}
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1.5">
          {t('quote.message')}
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          className={inputClass('message')}
        />
      </div>

      <button type="submit" className="btn-primary w-full gap-2 group py-4 text-base">
        <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        {t('quote.submit')}
      </button>
    </form>
  )
}
