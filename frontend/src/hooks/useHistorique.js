import { useQuery } from '@tanstack/react-query'
import { fetchAdminAuditLogs, fetchDirectionHistorique } from '../services/historiqueService'

export function useDirectionHistorique(code, params = {}) {
  return useQuery({
    queryKey: ['historique', 'direction', code, params],
    queryFn: () => fetchDirectionHistorique(code, params),
    enabled: Boolean(code),
  })
}

export function useAdminAuditLogs(params = {}, enabled = true) {
  return useQuery({
    queryKey: ['historique', 'admin', params],
    queryFn: () => fetchAdminAuditLogs(params),
    enabled,
  })
}
