import api from './api'
import { API_V1 } from '../config/api'

export async function fetchDashboard() {
  const { data } = await api.get(`${API_V1}/dashboard/`)
  return data
}

export async function fetchDirections() {
  const { data } = await api.get(`${API_V1}/directions/`)
  return data.results ?? data
}
