import { Truck, Wrench, HelpCircle, MessageSquare, LogOut, FileText } from 'lucide-react'

const cards = [
  { id: 'vehicles', label: 'Véhicules', icon: Truck, color: 'bg-primary/10 text-primary' },
  { id: 'quotes', label: 'Devis', icon: FileText, color: 'bg-primary/10 text-primary' },
  { id: 'services', label: 'Services', icon: Wrench, color: 'bg-primary/10 text-primary' },
  { id: 'faq', label: 'FAQ', icon: HelpCircle, color: 'bg-primary/10 text-primary' },
  { id: 'business', label: 'Infos', icon: MessageSquare, color: 'bg-primary/10 text-primary' },
]

export const AdminDashboard = ({ vehicleCount, quoteCount, onNavigate, onLogout }) => {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Tableau de bord</h2>
          <p className="text-gray-600 mt-1">Gérez le contenu de votre site.</p>
        </div>
        <button
          onClick={onLogout}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Déconnexion
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => {
          const Icon = card.icon
          const count = card.id === 'vehicles' ? vehicleCount : card.id === 'quotes' ? quoteCount : undefined
          return (
            <button
              key={card.id}
              onClick={() => onNavigate(card.id)}
              className="text-left bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-primary/30 transition-all"
            >
              <div className={`w-12 h-12 rounded-xl ${card.color} flex items-center justify-center mb-4`}>
                <Icon className="w-6 h-6" />
              </div>
              <p className="text-sm text-gray-500">{card.label}</p>
              {count !== undefined && (
                <p className="text-2xl font-bold text-gray-900 mt-1">{count}</p>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
