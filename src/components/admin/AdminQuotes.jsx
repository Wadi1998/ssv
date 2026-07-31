import { Trash2, RefreshCw, Mail, Phone, User, Wrench, Calendar } from 'lucide-react'

export const AdminQuotes = ({ quotes, onDelete, onReset }) => {
  const formatDate = (iso) => {
    return new Date(iso).toLocaleString('fr-BE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h2 className="text-xl font-semibold text-gray-900">Demandes de devis ({quotes.length})</h2>
        <button
          onClick={onReset}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-red-600 border border-gray-200 rounded-lg hover:border-red-300 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Vider la liste
        </button>
      </div>

      {quotes.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
          <p className="text-gray-500">Aucune demande de devis pour l'instant.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {quotes.map((quote) => (
            <div key={quote.id} className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-500 mb-1 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {formatDate(quote.createdAt)}
                  </p>
                  <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                    <User className="w-4 h-4 text-primary" />
                    {quote.name}
                  </h3>
                </div>
                <button
                  onClick={() => onDelete(quote.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  aria-label="Supprimer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <p className="flex items-center gap-2 text-gray-600">
                  <Phone className="w-4 h-4 text-primary" />
                  {quote.phone}
                </p>
                <p className="flex items-center gap-2 text-gray-600">
                  <Mail className="w-4 h-4 text-primary" />
                  {quote.email}
                </p>
                <p className="flex items-center gap-2 text-gray-600">
                  <Wrench className="w-4 h-4 text-primary" />
                  {quote.serviceType}
                </p>
                {quote.vehicleInfo && (
                  <p className="text-gray-600">Véhicule : {quote.vehicleInfo}</p>
                )}
              </div>

              {quote.message && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg text-sm text-gray-700">
                  {quote.message}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
