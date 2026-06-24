import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createActivite,
  deleteActivite,
  fetchActivites,
  updateActivite,
} from '../services/activiteService'

export function useActivites(params = {}) {
  return useQuery({
    queryKey: ['activites', params],
    queryFn: () => fetchActivites(params),
  })
}

export function useActiviteMutations() {
  const queryClient = useQueryClient()
  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ['activites'] })
    queryClient.invalidateQueries({ queryKey: ['direction-overview'] })
  }

  return {
    create: useMutation({ mutationFn: createActivite, onSuccess: invalidate }),
    update: useMutation({
      mutationFn: ({ id, payload }) => updateActivite(id, payload),
      onSuccess: invalidate,
    }),
    remove: useMutation({ mutationFn: deleteActivite, onSuccess: invalidate }),
  }
}
