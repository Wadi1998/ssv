import { Pencil, Trash2, Plus, RefreshCw, Check } from 'lucide-react'

export const AdminVehicleList = ({ vehicles, onEdit, onDelete, onNew, onReset }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h2 className="text-xl font-semibold text-gray-900">Catalogue ({vehicles.length})</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={onReset}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-primary border border-gray-200 rounded-lg hover:border-primary transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Reset
          </button>
          <button onClick={onNew} className="btn-primary text-sm gap-2">
            <Plus className="w-4 h-4" />
            Ajouter
          </button>
        </div>
      </div>

      <div className="space-y-3 max-h-[700px] overflow-y-auto pr-2">
        {vehicles.map((vehicle) => (
          <div
            key={vehicle.id}
            className="bg-white rounded-xl p-4 border border-gray-100 flex items-start justify-between gap-4 hover:shadow-sm transition-shadow"
          >
            <div className="flex-grow min-w-0">
              <h3 className="font-semibold text-gray-900 truncate">{vehicle.title}</h3>
              <p className="text-sm text-gray-500">
                {vehicle.price.toLocaleString('fr-BE')} € • {vehicle.mileage.toLocaleString('fr-BE')} km • {vehicle.year}
              </p>
              <div className="flex items-center gap-2 mt-2">
                {vehicle.featured && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full">
                    <Check className="w-3 h-3" />
                    Accueil
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => onEdit(vehicle)}
                className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
                aria-label="Modifier"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDelete(vehicle.id)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                aria-label="Supprimer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
