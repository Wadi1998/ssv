import { Mail, Clock, Phone } from 'lucide-react'
import { useContent } from '../hooks/useContent'

export const TopBar = () => {
  const { business } = useContent()

  return (
    <div className="bg-primary text-white text-sm py-2">
      <div className="container-custom">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6">
            <a
              href={`mailto:${business.email}`}
              className="flex items-center gap-2 hover:text-white/80 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>{business.email}</span>
            </a>
            <span className="hidden sm:inline text-white/50">|</span>
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Du lundi au vendredi sur rendez-vous uniquement
            </span>
          </div>
          <a
            href={`tel:${business.phone.replace(/\s/g, '')}`}
            className="flex items-center gap-2 font-medium hover:text-white/80 transition-colors"
          >
            <Phone className="w-4 h-4" />
            {business.phone}
          </a>
        </div>
      </div>
    </div>
  )
}
