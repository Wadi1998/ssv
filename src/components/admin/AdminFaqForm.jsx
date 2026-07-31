import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Save, Plus, X } from 'lucide-react'

export const AdminFaqForm = ({ faqKeys, onSubmit }) => {
  const { t } = useTranslation()
  const [items, setItems] = useState(
    faqKeys.map((key) => ({
      key,
      question: t(`faq.items.${key}.question`),
      answer: t(`faq.items.${key}.answer`),
    }))
  )

  const handleChange = (index, field, value) => {
    setItems((prev) => {
      const updated = [...prev]
      updated[index] = { ...updated[index], [field]: value }
      return updated
    })
  }

  const addItem = () => {
    const newKey = `custom-${Date.now()}`
    setItems((prev) => [...prev, { key: newKey, question: '', answer: '' }])
  }

  const removeItem = (index) => {
    setItems((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(items)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Questions fréquentes</h2>
        <button type="button" onClick={addItem} className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary-dark font-medium">
          <Plus className="w-4 h-4" />
          Ajouter
        </button>
      </div>

      {items.map((item, index) => (
        <div key={item.key} className="bg-white rounded-xl p-6 border border-gray-100 space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">Question {index + 1}</label>
            <button type="button" onClick={() => removeItem(index)} className="text-gray-400 hover:text-red-600">
              <X className="w-4 h-4" />
            </button>
          </div>
          <input
            type="text"
            value={item.question}
            onChange={(e) => handleChange(index, 'question', e.target.value)}
            placeholder="Question"
            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
          />
          <textarea
            value={item.answer}
            onChange={(e) => handleChange(index, 'answer', e.target.value)}
            placeholder="Réponse"
            rows={3}
            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
          />
        </div>
      ))}

      <button type="submit" className="btn-primary gap-2">
        <Save className="w-4 h-4" />
        Enregistrer
      </button>
    </form>
  )
}
