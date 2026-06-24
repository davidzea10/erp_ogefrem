import { useQuery } from '@tanstack/react-query'
import { fetchDirections } from '../services/dashboardService'

export function useDirections() {
  return useQuery({
    queryKey: ['directions'],
    queryFn: fetchDirections,
  })
}
