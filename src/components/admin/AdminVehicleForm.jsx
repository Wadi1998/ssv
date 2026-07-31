import { useState, useEffect } from 'react'
import { Save, X, Plus } from 'lucide-react'

const emptyVehicle = {
  title: '',
  subtitle: '',
  price: '',
  mileage: '',
  fuel: 'Diesel',
  year: new Date().getFullYear(),
  image: '',
  description: '',
  features: [],
  featured: true,
}

export const AdminVehicleForm = ({ vehicle, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState(emptyVehicle)
  const [featureInput, setFeatureInput] = useState('')

  useEffect(() => {
    if (vehicle) {
      setFormData({
        ...vehicle,
        price: String(vehicle.price),
        mileage: String(vehicle.mileage),
        features: vehicle.features || [],
      })
    } else {
      setFormData(emptyVehicle)
    }
    setFeatureInput('')
  }, [vehicle])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const addFeature = () => {
    if (!featureInput.trim()) return
    setFormData((prev) => ({
      ...prev,
      features: [...(prev.features || []), featureInput.trim()],
    }))
    setFeatureInput('')
  }

  const removeFeature = (index) => {
    setFormData((prev) => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index),
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({
      ...formData,
      price: Number(formData.price) || 0,
      mileage: Number(formData.mileage) || 0,
      year: Number(formData.year) || new Date().getFullYear(),
    })
  }

  const inputClass = "w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">
          {vehicle ? 'Modifier le véhicule' : 'Ajouter un véhicule'}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Titre</label>
          <input type="text" name="title" value={formData.title} onChange={handleChange} required className={inputClass} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Sous-titre</label>
          <input type="text" name="subtitle" value={formData.subtitle} onChange={handleChange} className={inputClass} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Prix (€)</label>
          <input type="number" name="price" value={formData.price} onChange={handleChange} required min="0" className={inputClass} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Kilométrage</label>
          <input type="number" name="mileage" value={formData.mileage} onChange={handleChange} required min="0" className={inputClass} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Année</label>
          <input type="number" name="year" value={formData.year} onChange={handleChange} required min="1900" max="2099" className={inputClass} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Carburant</label>
          <input type="text" name="fuel" value={formData.fuel} onChange={handleChange} required className={inputClass} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
          <input type="text" name="image" value={formData.image} onChange={handleChange} placeholder="/vehicles/mon-image.jpg" className={inputClass} />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea name="description" value={formData.description} onChange={handleChange} rows={4} className={inputClass} />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Caractéristiques</label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={featureInput}
            onChange={(e) => setFeatureInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature())}
            placeholder="Ajouter une caractéristique"
            className="flex-grow px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
          />
          <button type="button" onClick={addFeature} className="px-4 py-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {(formData.features || []).map((feature, index) => (
            <span key={index} className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
              {feature}
              <button type="button" onClick={() => removeFeature(index)} className="hover:text-red-600" aria-label="Supprimer">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input type="checkbox" name="featured" id="featured" checked={formData.featured} onChange={handleChange} className="w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary" />
        <label htmlFor="featured" className="text-sm font-medium text-gray-700">Afficher en page d'accueil</label>
      </div>

      <div className="pt-4 flex gap-3">
        <button type="submit" className="btn-primary gap-2 flex-1 justify-center">
          <Save className="w-4 h-4" />
          Enregistrer
        </button>
        {vehicle && (
          <button type="button" onClick={onCancel} className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors">
            Annuler
          </button>
        )}
      </div>
    </form>
  )
}
