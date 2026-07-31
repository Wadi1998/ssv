import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Menu, Phone, User, Wrench } from 'lucide-react'
import { TopBar } from './TopBar'
import { MobileMenu } from './MobileMenu'
import { authService } from '../services/authService'
import { useContent } from '../hooks/useContent'

const languages = [
  { code: 'fr', label: 'FR' },
  { code: 'nl', label: 'NL' },
  { code: 'de', label: 'DE' },
  { code: 'en', label: 'EN' },
]

const navItems = [
  { to: '/', labelKey: 'nav.home' },
  { to: '/services', labelKey: 'nav.services' },
  { to: '/vehicles', labelKey: 'nav.vehicles' },
  { to: '/quote', labelKey: 'nav.quote' },
]

export const Navbar = () => {
  const { t, i18n } = useTranslation()
  const { business } = useContent()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  const isAuthenticated = authService.isAuthenticated()

  const changeLanguage = (code) => {
    i18n.changeLanguage(code)
  }

  const isActive = (path) => location.pathname === path

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <TopBar />
      <div className="container-custom">
        <nav className="flex items-center justify-between h-16 md:h-20" aria-label="Navigation principale">
          <Link to="/" className="flex items-center gap-2 text-secondary font-bold text-xl md:text-2xl tracking-tight">
            <Wrench className="w-6 h-6 md:w-8 md:h-8 text-primary" />
            <span>S&S bv</span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`text-sm font-medium uppercase tracking-wide transition-colors hover:text-primary ${
                  isActive(item.to) ? 'text-primary' : 'text-secondary'
                }`}
              >
                {t(item.labelKey)}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => changeLanguage(lang.code)}
                  className={`px-2 py-1 text-xs font-medium rounded-md transition-colors ${
                    i18n.language === lang.code
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                  aria-label={`Switch to ${lang.label}`}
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
            <Link
              to="/admin"
              className={`p-2 rounded-lg transition-colors ${
                isActive('/admin') ? 'bg-primary/10 text-primary' : 'text-gray-600 hover:text-primary hover:bg-gray-50'
              }`}
              aria-label={t('nav.admin')}
            >
              <User className="w-5 h-5" />
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <Link
              to="/admin"
              className={`p-2 rounded-lg transition-colors ${
                isActive('/admin') ? 'bg-primary/10 text-primary' : 'text-gray-600 hover:text-primary'
              }`}
              aria-label={t('nav.admin')}
            >
              <User className="w-5 h-5" />
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-gray-700 hover:text-primary"
              aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={isMenuOpen}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </nav>
      </div>

      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        currentLang={i18n.language}
        onChangeLanguage={changeLanguage}
        isAuthenticated={isAuthenticated}
      />
    </header>
  )
}
