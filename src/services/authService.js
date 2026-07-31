const SESSION_KEY = 'ssbv_admin_session'
const DEFAULT_PASSWORD_HASH = '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918' // sha256('admin')

const sha256 = async (message) => {
  const encoder = new TextEncoder()
  const data = encoder.encode(message)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('')
}

export const authService = {
  isAuthenticated: () => {
    if (typeof window === 'undefined') return false
    return window.localStorage.getItem(SESSION_KEY) === 'true'
  },

  login: async (password) => {
    const hash = await sha256(password)
    if (hash === DEFAULT_PASSWORD_HASH) {
      window.localStorage.setItem(SESSION_KEY, 'true')
      return true
    }
    return false
  },

  logout: () => {
    if (typeof window === 'undefined') return
    window.localStorage.removeItem(SESSION_KEY)
  },
}
