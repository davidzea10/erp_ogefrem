import { useQuery } from '@tanstack/react-query'
import { fetchDirectionOverview } from '../services/directionService'

export function useDirectionOverview(code) {
  return useQuery({
    queryKey: ['direction-overview', code?.toUpperCase()],
    queryFn: () => fetchDirectionOverview(code),
    enabled: Boolean(code),
  })
}
