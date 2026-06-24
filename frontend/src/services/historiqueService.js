import api from './api'
import { API_V1 } from '../config/api'

export async function fetchDirectionHistorique(code, { action, limit = 100 } = {}) {
  const params = { limit }
  if (action) params.action = action
  const { data } = await api.get(`${API_V1}/directions/${code}/historique/`, { params })
  return data
}

export async function fetchAdminAuditLogs({ action, entity_type, limit = 200 } = {}) {
  const params = { limit }
  if (action) params.action = action
  if (entity_type) params.entity_type = entity_type
  const { data } = await api.get(`${API_V1}/admin/audit-logs/`, { params })
  return data
}

export const ACTION_FILTERS = [
  { value: '', label: 'Toutes les actions' },
  { value: 'create', label: 'Création' },
  { value: 'update', label: 'Modification' },
  { value: 'submit', label: 'Soumission' },
  { value: 'validate', label: 'Validation' },
  { value: 'reject', label: 'Rejet' },
  { value: 'soft_delete', label: 'Suppression' },
]

export const ENTITY_FILTERS = [
  { value: '', label: 'Toutes les entités' },
  { value: 'rapport', label: 'Rapport' },
  { value: 'document', label: 'Document' },
  { value: 'statistique', label: 'Statistique' },
  { value: 'compterendu', label: 'Compte-rendu' },
  { value: 'activite', label: 'Activité' },
]
