import api from './api'
import { API_V1 } from '../config/api'
import { multipartHeaders } from '../utils/formDataHelpers'

const BASE = `${API_V1}/activites`

function isFormData(payload) {
  return typeof FormData !== 'undefined' && payload instanceof FormData
}

export async function fetchActivites({ page = 1, statut, priorite } = {}) {
  const params = { page }
  if (statut) params.statut = statut
  if (priorite) params.priorite = priorite
  const { data } = await api.get(`${BASE}/`, { params })
  return data
}

export async function createActivite(payload) {
  const config = isFormData(payload) ? { headers: multipartHeaders() } : {}
  const { data } = await api.post(`${BASE}/`, payload, config)
  return data
}

export async function updateActivite(id, payload) {
  const config = isFormData(payload) ? { headers: multipartHeaders() } : {}
  const { data } = await api.patch(`${BASE}/${id}/`, payload, config)
  return data
}

export async function deleteActivite(id) {
  await api.delete(`${BASE}/${id}/`)
}
