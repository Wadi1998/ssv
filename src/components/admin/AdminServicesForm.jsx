import { useState } from 'react'
import { Save, Wrench, ClipboardCheck, Truck } from 'lucide-react'

const iconMap = {
  Wrench,
  ClipboardCheck,
  Truck,
}

export const AdminServicesForm = ({ services, onSubmit }) => {
  const [formData, setFormData] = useState(services)

  const handleChange = (index, field, value) => {
    setFormData((prev) => {
      const updated = [...prev]
      updated[index] = { ...updated[index], [field]: value }
      return updated
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Services</h2>

      {formData.map((service, index) => {
        const Icon = iconMap[service.icon] || Wrench
        return (
          <div key={service.id} className="bg-white rounded-xl p-6 border border-gray-100 space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <p className="font-medium text-gray-900">Service {index + 1}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Titre (clé de traduction)</label>
              <input
                type="text"
                value={service.titleKey}
                onChange={(e) => handleChange(index, 'titleKey', e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description (clé de traduction)</label>
              <input
                type="text"
                value={service.descriptionKey}
                onChange={(e) => handleChange(index, 'descriptionKey', e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>
          </div>
        )
      })}

      <button type="submit" className="btn-primary gap-2">
        <Save className="w-4 h-4" />
        Enregistrer
      </button>
    </form>
  )
}
