import { useState, useEffect } from 'react'
import { Save } from 'lucide-react'

export const AdminBusinessForm = ({ business, onSubmit }) => {
  const [formData, setFormData] = useState(business)

  useEffect(() => {
    setFormData(business)
  }, [business])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const inputClass = "w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Informations de l'entreprise</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required className={inputClass} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">TVA</label>
          <input type="text" name="vat" value={formData.vat} onChange={handleChange} className={inputClass} />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Adresse</label>
        <input type="text" name="address" value={formData.address} onChange={handleChange} required className={inputClass} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
          <input type="text" name="phone" value={formData.phone} onChange={handleChange} required className={inputClass} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required className={inputClass} />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Horaires semaine</label>
        <input type="text" name="weekdays" value={formData.hours.weekdays} onChange={(e) => setFormData((prev) => ({ ...prev, hours: { ...prev.hours, weekdays: e.target.value } }))} className={inputClass} />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Horaires weekend</label>
        <input type="text" name="weekend" value={formData.hours.weekend} onChange={(e) => setFormData((prev) => ({ ...prev, hours: { ...prev.hours, weekend: e.target.value } }))} className={inputClass} />
      </div>

      <button type="submit" className="btn-primary gap-2">
        <Save className="w-4 h-4" />
        Enregistrer
      </button>
    </form>
  )
}
