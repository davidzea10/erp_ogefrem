import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createStatistique,
  deleteStatistique,
  fetchStatistiques,
  rejectStatistique,
  submitStatistique,
  updateStatistique,
  validateStatistique,
} from '../services/statistiqueService'

export function useStatistiques(params = {}) {
  return useQuery({
    queryKey: ['statistiques', params],
    queryFn: () => fetchStatistiques(params),
  })
}

export function useStatistiqueMutations() {
  const queryClient = useQueryClient()
  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ['statistiques'] })
    queryClient.invalidateQueries({ queryKey: ['direction-overview'] })
  }

  return {
    create: useMutation({ mutationFn: createStatistique, onSuccess: invalidate }),
    update: useMutation({
      mutationFn: ({ id, payload }) => updateStatistique(id, payload),
      onSuccess: invalidate,
    }),
    submit: useMutation({ mutationFn: submitStatistique, onSuccess: invalidate }),
    validate: useMutation({ mutationFn: validateStatistique, onSuccess: invalidate }),
    reject: useMutation({
      mutationFn: ({ id, commentaire }) => rejectStatistique(id, commentaire),
      onSuccess: invalidate,
    }),
    remove: useMutation({ mutationFn: deleteStatistique, onSuccess: invalidate }),
  }
}
