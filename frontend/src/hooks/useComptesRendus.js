import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createCompteRendu,
  deleteCompteRendu,
  fetchComptesRendus,
  rejectCompteRendu,
  submitCompteRendu,
  updateCompteRendu,
  validateCompteRendu,
} from '../services/compteRenduService'

export function useComptesRendus(params = {}) {
  return useQuery({
    queryKey: ['comptes-rendus', params],
    queryFn: () => fetchComptesRendus(params),
  })
}

export function useCompteRenduMutations() {
  const queryClient = useQueryClient()
  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ['comptes-rendus'] })
    queryClient.invalidateQueries({ queryKey: ['direction-overview'] })
  }

  return {
    create: useMutation({ mutationFn: createCompteRendu, onSuccess: invalidate }),
    update: useMutation({
      mutationFn: ({ id, payload }) => updateCompteRendu(id, payload),
      onSuccess: invalidate,
    }),
    submit: useMutation({ mutationFn: submitCompteRendu, onSuccess: invalidate }),
    validate: useMutation({ mutationFn: validateCompteRendu, onSuccess: invalidate }),
    reject: useMutation({
      mutationFn: ({ id, commentaire }) => rejectCompteRendu(id, commentaire),
      onSuccess: invalidate,
    }),
    remove: useMutation({ mutationFn: deleteCompteRendu, onSuccess: invalidate }),
  }
}
