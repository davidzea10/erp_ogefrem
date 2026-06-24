import api from './api'
import { API_V1 } from '../config/api'

const BASE = `${API_V1}/documents`

export async function fetchDocuments({ page = 1, page_size, statut, type_document, search } = {}) {
  const params = { page }
  if (page_size) params.page_size = page_size
  if (statut) params.statut = statut
  if (type_document) params.type_document = type_document
  if (search) params.search = search
  const { data } = await api.get(`${BASE}/`, { params })
  return data
}

export async function createDocument(formData) {
  const { data } = await api.post(`${BASE}/`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export async function updateDocument(id, formData) {
  const { data } = await api.patch(`${BASE}/${id}/`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export async function submitDocument(id) {
  const { data } = await api.post(`${BASE}/${id}/submit/`)
  return data
}

export async function validateDocument(id) {
  const { data } = await api.post(`${BASE}/${id}/validate/`)
  return data
}

export async function rejectDocument(id, commentaire) {
  const { data } = await api.post(`${BASE}/${id}/reject/`, { commentaire })
  return data
}

export async function deleteDocument(id) {
  await api.delete(`${BASE}/${id}/`)
}

export const DOCUMENT_TYPES = [
  { value: 'note', label: 'Note' },
  { value: 'decision', label: 'Décision' },
  { value: 'procedure', label: 'Procédure' },
  { value: 'contrat', label: 'Contrat' },
  { value: 'rapport', label: 'Rapport' },
]
