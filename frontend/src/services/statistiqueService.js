import api from './api'
import { API_V1 } from '../config/api'
import { multipartHeaders } from '../utils/formDataHelpers'

const BASE = `${API_V1}/statistiques`

function isFormData(payload) {
  return typeof FormData !== 'undefined' && payload instanceof FormData
}

export async function fetchStatistiques({ page = 1, page_size, statut, periode } = {}) {
  const params = { page }
  if (page_size) params.page_size = page_size
  if (statut) params.statut = statut
  if (periode) params.periode = periode
  const { data } = await api.get(`${BASE}/`, { params })
  return data
}

export async function createStatistique(payload) {
  const config = isFormData(payload) ? { headers: multipartHeaders() } : {}
  const { data } = await api.post(`${BASE}/`, payload, config)
  return data
}

export async function updateStatistique(id, payload) {
  const config = isFormData(payload) ? { headers: multipartHeaders() } : {}
  const { data } = await api.patch(`${BASE}/${id}/`, payload, config)
  return data
}

export async function submitStatistique(id) {
  const { data } = await api.post(`${BASE}/${id}/submit/`)
  return data
}

export async function validateStatistique(id) {
  const { data } = await api.post(`${BASE}/${id}/validate/`)
  return data
}

export async function rejectStatistique(id, commentaire) {
  const { data } = await api.post(`${BASE}/${id}/reject/`, { commentaire })
  return data
}

export async function deleteStatistique(id) {
  await api.delete(`${BASE}/${id}/`)
}
