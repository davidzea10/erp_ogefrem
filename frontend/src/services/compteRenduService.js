import api from './api'
import { API_V1 } from '../config/api'

const BASE = `${API_V1}/comptes-rendus`

export async function fetchComptesRendus({ page = 1, statut } = {}) {
  const params = { page }
  if (statut) params.statut = statut
  const { data } = await api.get(`${BASE}/`, { params })
  return data
}

export async function createCompteRendu(payload) {
  const { data } = await api.post(`${BASE}/`, payload)
  return data
}

export async function updateCompteRendu(id, payload) {
  const { data } = await api.patch(`${BASE}/${id}/`, payload)
  return data
}

export async function submitCompteRendu(id) {
  const { data } = await api.post(`${BASE}/${id}/submit/`)
  return data
}

export async function validateCompteRendu(id) {
  const { data } = await api.post(`${BASE}/${id}/validate/`)
  return data
}

export async function rejectCompteRendu(id, commentaire) {
  const { data } = await api.post(`${BASE}/${id}/reject/`, { commentaire })
  return data
}

export async function deleteCompteRendu(id) {
  await api.delete(`${BASE}/${id}/`)
}
