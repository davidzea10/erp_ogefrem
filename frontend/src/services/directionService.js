import api from './api'
import { API_V1 } from '../config/api'

export async function fetchDirectionOverview(code) {
  const { data } = await api.get(`${API_V1}/directions/${code.toUpperCase()}/overview/`)
  return data
}
