import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authService } from '../services/authService'
import { translationsService } from '../services/translationsService'
import { useVehicles } from '../hooks/useVehicles'
import { useContent } from '../hooks/useContent'
import { reloadTranslations } from '../i18n'
import { AdminLogin } from '../components/admin/AdminLogin'
import { AdminDashboard } from '../components/admin/AdminDashboard'
import { AdminVehicleList } from '../components/admin/AdminVehicleList'
import { AdminVehicleForm } from '../components/admin/AdminVehicleForm'
import { AdminBusinessForm } from '../components/admin/AdminBusinessForm'
import { AdminServicesForm } from '../components/admin/AdminServicesForm'
import { AdminFaqForm } from '../components/admin/AdminFaqForm'
import { AdminQuotes } from '../components/admin/AdminQuotes'
import { useQuotes } from '../hooks/useQuotes'

const SECTIONS = {
  dashboard: 'dashboard',
  vehicles: 'vehicles',
  business: 'business',
  services: 'services',
  faq: 'faq',
  quotes: 'quotes',
}

export const AdminPage = () => {
  const navigate = useNavigate()
  const [isAuthenticated, setIsAuthenticated] = useState(authService.isAuthenticated())
  const [section, setSection] = useState(SECTIONS.dashboard)
  const [editingVehicle, setEditingVehicle] = useState(null)
  const [message, setMessage] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(null)

  const { vehicles, createVehicle, updateVehicle, deleteVehicle, resetVehicles } = useVehicles()
  const { business, services, faq, updateBusiness, updateServices, updateFaq } = useContent()
  const { quotes, deleteQuote, resetQuotes } = useQuotes()

  const showMessage = (text) => {
    setMessage(text)
    setTimeout(() => setMessage(null), 4000)
  }

  const handleLogin = () => setIsAuthenticated(true)

  const handleLogout = () => {
    authService.logout()
    setIsAuthenticated(false)
    setSection(SECTIONS.dashboard)
    navigate('/')
  }

  const handleNewVehicle = () => setEditingVehicle(null)

  const handleEditVehicle = (vehicle) => setEditingVehicle(vehicle)

  const handleDeleteVehicle = (id) => {
    deleteVehicle(id)
    setConfirmDelete(null)
    showMessage('Véhicule supprimé.')
  }

  const handleSaveVehicle = (vehicle) => {
    if (editingVehicle) {
      updateVehicle(editingVehicle.id, vehicle)
    } else {
      createVehicle(vehicle)
    }
    setEditingVehicle(null)
    showMessage('Véhicule enregistré.')
  }

  const handleResetVehicles = () => {
    if (window.confirm('Réinitialiser le catalogue aux véhicules par défaut ?')) {
      resetVehicles()
      showMessage('Catalogue réinitialisé.')
    }
  }

  const handleSaveBusiness = (data) => {
    updateBusiness(data)
    showMessage('Informations enregistrées.')
  }

  const handleSaveServices = (data) => {
    updateServices(data)
    showMessage('Services enregistrés.')
  }

  const handleSaveFaq = (items) => {
    translationsService.updateFaq(items)
    reloadTranslations()
    updateFaq(items.map((item) => item.key))
    showMessage('FAQ enregistrée.')
  }

  const handleDeleteQuote = (id) => {
    deleteQuote(id)
    showMessage('Devis supprimé.')
  }

  const handleResetQuotes = () => {
    if (window.confirm('Vider toutes les demandes de devis ?')) {
      resetQuotes()
      showMessage('Devis vidés.')
    }
  }

  if (!isAuthenticated) {
    return (
      <main className="section bg-white">
        <div className="container-custom">
          <AdminLogin onLogin={handleLogin} />
        </div>
      </main>
    )
  }

  const renderSection = () => {
    switch (section) {
      case SECTIONS.vehicles:
        return (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
            <AdminVehicleList
              vehicles={vehicles}
              onEdit={handleEditVehicle}
              onDelete={setConfirmDelete}
              onNew={handleNewVehicle}
              onReset={handleResetVehicles}
            />
            <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm">
              <AdminVehicleForm
                vehicle={editingVehicle}
                onSubmit={handleSaveVehicle}
                onCancel={handleNewVehicle}
              />
            </div>
          </div>
        )
      case SECTIONS.business:
        return <AdminBusinessForm business={business} onSubmit={handleSaveBusiness} />
      case SECTIONS.services:
        return <AdminServicesForm services={services} onSubmit={handleSaveServices} />
      case SECTIONS.faq:
        return <AdminFaqForm faqKeys={faq} onSubmit={handleSaveFaq} />
      case SECTIONS.quotes:
        return <AdminQuotes quotes={quotes} onDelete={handleDeleteQuote} onReset={handleResetQuotes} />
      default:
        return <AdminDashboard vehicleCount={vehicles.length} quoteCount={quotes.length} onNavigate={setSection} onLogout={handleLogout} />
    }
  }

  return (
    <>
      <main>
        <section className="bg-secondary py-12 md:py-16">
          <div className="container-custom">
            <h1 className="text-3xl md:text-4xl font-bold text-white">Panneau d'administration</h1>
            <p className="text-gray-200 mt-2">Gérez les véhicules et le contenu du site.</p>
          </div>
        </section>

        <section className="section bg-gray-50">
          <div className="container-custom">
            {message && (
              <div className="mb-6 p-4 rounded-xl text-sm font-medium bg-green-50 text-green-800 border border-green-200">
                {message}
              </div>
            )}

            <div className="flex flex-wrap gap-2 mb-8">
              {Object.values(SECTIONS).map((key) => (
                <button
                  key={key}
                  onClick={() => setSection(key)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    section === key
                      ? 'bg-primary text-white'
                      : 'bg-white text-gray-700 hover:text-primary border border-gray-200'
                  }`}
                >
                  {key === 'dashboard' && 'Dashboard'}
                  {key === 'vehicles' && 'Véhicules'}
                  {key === 'quotes' && 'Devis'}
                  {key === 'business' && 'Infos'}
                  {key === 'services' && 'Services'}
                  {key === 'faq' && 'FAQ'}
                </button>
              ))}
            </div>

            {renderSection()}
          </div>
        </section>
      </main>

      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Supprimer ce véhicule ?</h3>
            <p className="text-gray-600 text-sm mb-6">Cette action est irréversible.</p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={() => handleDeleteVehicle(confirmDelete)}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
