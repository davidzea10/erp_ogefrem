import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createRapport,
  deleteRapport,
  fetchRapport,
  fetchRapports,
  rejectRapport,
  submitRapport,
  updateRapport,
  validateRapport,
} from '../services/rapportService'

export function useRapports({ page = 1, statut, periode } = {}) {
  return useQuery({
    queryKey: ['rapports', { page, statut, periode }],
    queryFn: () => fetchRapports({ page, statut, periode }),
  })
}

export function useRapport(id) {
  return useQuery({
    queryKey: ['rapport', id],
    queryFn: () => fetchRapport(id),
    enabled: Boolean(id),
  })
}

export function useRapportMutations() {
  const queryClient = useQueryClient()

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ['rapports'] })
    queryClient.invalidateQueries({ queryKey: ['direction-overview'] })
  }

  const create = useMutation({
    mutationFn: createRapport,
    onSuccess: invalidate,
  })

  const update = useMutation({
    mutationFn: ({ id, payload }) => updateRapport(id, payload),
    onSuccess: invalidate,
  })

  const submit = useMutation({
    mutationFn: submitRapport,
    onSuccess: invalidate,
  })

  const validate = useMutation({
    mutationFn: validateRapport,
    onSuccess: invalidate,
  })

  const reject = useMutation({
    mutationFn: ({ id, commentaire }) => rejectRapport(id, commentaire),
    onSuccess: invalidate,
  })

  const remove = useMutation({
    mutationFn: deleteRapport,
    onSuccess: invalidate,
  })

  return { create, update, submit, validate, reject, remove }
}
