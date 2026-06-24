import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { authenticateLogin } from '../services/authService'

const STORAGE_KEY = 'ogefrem_username'

const ROLE_LABELS = {
  DG: 'Directeur Général',
  DGA: 'Directeur Général Adjoint',
  DIR: 'Directeur de direction',
  SOUS_DIR: 'Sous-directeur',
  ADMIN: 'Administrateur',
}

const AuthContext = createContext(null)

function deriveRole(username) {
  if (!username) return null
  if (username === 'dg') return 'DG'
  if (username === 'dga') return 'DGA'
  if (username === 'admin_erp' || username === 'bernice_api') return 'ADMIN'
  if (username.startsWith('dir_')) return 'DIR'
  if (username.startsWith('sous_dir_')) return 'SOUS_DIR'
  return 'SOUS_DIR'
}

function deriveDirectionCode(username) {
  if (!username) return null
  const match = username.match(/(?:dir|sous_dir)_(.+)/)
  return match ? match[1].toUpperCase() : null
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const username = localStorage.getItem(STORAGE_KEY)
    if (!username) return null
    return {
      username,
      role: deriveRole(username),
      directionCode: deriveDirectionCode(username),
    }
  })

  const login = useCallback(async (username, password) => {
    const trimmed = await authenticateLogin(username, password)
    localStorage.setItem(STORAGE_KEY, trimmed)
    const profile = {
      username: trimmed,
      role: deriveRole(trimmed),
      directionCode: deriveDirectionCode(trimmed),
    }
    setUser(profile)
    return profile
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      roleLabel: user ? ROLE_LABELS[user.role] || user.role : null,
      login,
      logout,
    }),
    [user, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth doit être utilisé dans AuthProvider')
  }
  return ctx
}
