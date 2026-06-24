import api from './api'
import { API_V1 } from '../config/api'
import { multipartHeaders } from '../utils/formDataHelpers'

function isFormData(payload) {
  return typeof FormData !== 'undefined' && payload instanceof FormData
}

export async function fetchRapports({ page = 1, statut, periode } = {}) {
  const params = { page }
  if (statut) params.statut = statut
  if (periode) params.periode = periode
  const { data } = await api.get(`${API_V1}/rapports/`, { params })
  return data
}

export async function fetchRapport(id) {
  const { data } = await api.get(`${API_V1}/rapports/${id}/`)
  return data
}

export async function createRapport(payload) {
  const config = isFormData(payload) ? { headers: multipartHeaders() } : {}
  const { data } = await api.post(`${API_V1}/rapports/`, payload, config)
  return data
}

export async function updateRapport(id, payload) {
  const config = isFormData(payload) ? { headers: multipartHeaders() } : {}
  const { data } = await api.patch(`${API_V1}/rapports/${id}/`, payload, config)
  return data
}

export async function submitRapport(id) {
  const { data } = await api.post(`${API_V1}/rapports/${id}/submit/`)
  return data
}

export async function validateRapport(id) {
  const { data } = await api.post(`${API_V1}/rapports/${id}/validate/`)
  return data
}

export async function rejectRapport(id, commentaire) {
  const { data } = await api.post(`${API_V1}/rapports/${id}/reject/`, { commentaire })
  return data
}

export async function deleteRapport(id) {
  await api.delete(`${API_V1}/rapports/${id}/`)
}
