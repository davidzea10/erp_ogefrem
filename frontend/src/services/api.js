import axios from 'axios'
import { API_BASE_URL } from '../config/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const username = localStorage.getItem('ogefrem_username')
  if (username) {
    config.headers['X-Username'] = username
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const data = error.response?.data
    let message = error.message || 'Erreur de communication avec le serveur.'
    if (typeof data?.detail === 'string') {
      message = data.detail
    } else if (data && typeof data === 'object') {
      const entries = Object.entries(data)
      if (entries.length) {
        const [field, val] = entries[0]
        const text = Array.isArray(val) ? val[0] : String(val)
        const labels = {
          direction: 'Direction',
          titre: 'Titre',
          periode: 'Période',
          contenu: 'Contenu',
          resume: 'Résumé',
          fichier: 'Fichier',
        }
        if (text === 'Ce champ est obligatoire.' && labels[field]) {
          message = `Le champ « ${labels[field]} » est obligatoire.`
        } else {
          message = labels[field] ? `${labels[field]} : ${text}` : text
        }
      }
    }
    return Promise.reject(new Error(message))
  },
)

export default api
