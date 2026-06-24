import axios from 'axios'
import api from './api'
import { API_V1 } from '../config/api'

const DEMO_PASSWORD = 'Ogefrem2026!'

export class AuthError extends Error {
  constructor(code, message) {
    super(message)
    this.name = 'AuthError'
    this.code = code
  }
}

/**
 * Valide identifiant + mot de passe puis vérifie le compte côté API (mode dev X-Username).
 */
export async function authenticateLogin(username, password) {
  const trimmed = username.trim()
  if (!trimmed) {
    throw new AuthError('empty', 'Veuillez saisir votre identifiant.')
  }
  if (!password) {
    throw new AuthError('empty', 'Veuillez saisir votre mot de passe.')
  }
  if (password !== DEMO_PASSWORD) {
    throw new AuthError('invalid_password', 'Mot de passe incorrect.')
  }

  try {
    await api.get(`${API_V1}/directions/`, {
      headers: { 'X-Username': trimmed },
      params: { page_size: 1 },
    })
  } catch (error) {
    const detail = error.response?.data?.detail || error.message || ''
    const text = String(detail)
    if (text.toLowerCase().includes('introuvable')) {
      throw new AuthError('invalid_user', 'Identifiant inconnu. Vérifiez votre saisie.')
    }
    if (!error.response) {
      throw new AuthError(
        'network',
        'Serveur inaccessible. Vérifiez que Django tourne sur le port 8000.',
      )
    }
    throw new AuthError('server', text || 'Erreur serveur lors de la connexion.')
  }

  await assertAccountActive(trimmed)

  return trimmed
}

async function assertAccountActive(username) {
  try {
    const base = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')
    const { data: users } = await axios.get(`${base}/api/v1/admin/users/`, { timeout: 5000 })
    const account = users.find((u) => u.username === username)
    if (account && account.is_active === false) {
      throw new AuthError('locked', 'Compte verrouillé. Contactez l\'administrateur.')
    }
  } catch (error) {
    if (error instanceof AuthError) throw error
  }
}

export async function verifyApiConnection() {
  const { data } = await api.get(`${API_V1}/directions/`, { params: { page_size: 1 } })
  return data
}
