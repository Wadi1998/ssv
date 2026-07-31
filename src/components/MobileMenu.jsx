import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { X, Home, Wrench, Truck, FileText, Phone, User } from 'lucide-react'
import { authService } from '../services/authService'
import { useContent } from '../hooks/useContent'

const languages = [
  { code: 'fr', label: 'FR' },
  { code: 'nl', label: 'NL' },
  { code: 'de', label: 'DE' },
  { code: 'en', label: 'EN' },
]

const navItems = [
  { to: '/', labelKey: 'nav.home', icon: Home },
  { to: '/services', labelKey: 'nav.services', icon: Wrench },
  { to: '/vehicles', labelKey: 'nav.vehicles', icon: Truck },
  { to: '/quote', labelKey: 'nav.quote', icon: FileText },
]

export const MobileMenu = ({ isOpen, onClose, currentLang, onChangeLanguage }) => {
  const { t } = useTranslation()
  const { business } = useContent()
  const location = useLocation()
  const isAuthenticated = authService.isAuthenticated()

  if (!isOpen) return null

  const isActive = (path) => location.pathname === path

  return (
    <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
      <div className="container-custom py-4 space-y-2">
        <div className="flex items-center justify-between pb-2 border-b border-gray-100">
          <span className="text-sm font-medium text-gray-500">Menu</span>
          <button onClick={onClose} className="p-2 text-gray-500 hover:text-primary">
            <X className="w-5 h-5" />
          </button>
        </div>

        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium ${
                isActive(item.to)
                  ? 'bg-primary/10 text-primary'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Icon className="w-5 h-5" />
              {t(item.labelKey)}
            </Link>
          )
        })}

        <Link
          to="/admin"
          onClick={onClose}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium ${
            isActive('/admin')
              ? 'bg-primary/10 text-primary'
              : 'text-gray-700 hover:bg-gray-50'
          }`}
        >
          <User className="w-5 h-5" />
          {isAuthenticated ? t('nav.admin') : 'Admin'}
        </Link>

        <div className="pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => onChangeLanguage(lang.code)}
                  className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                    currentLang === lang.code
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
            <a
              href={`tel:${business.phone.replace(/\s/g, '')}`}
              className="btn-primary text-sm gap-2"
            >
              <Phone className="w-4 h-4" />
              {business.phone}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
