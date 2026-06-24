import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createDocument,
  deleteDocument,
  fetchDocuments,
  rejectDocument,
  submitDocument,
  updateDocument,
  validateDocument,
} from '../services/documentService'

export function useDocuments(params = {}) {
  return useQuery({
    queryKey: ['documents', params],
    queryFn: () => fetchDocuments(params),
  })
}

export function useDocumentMutations() {
  const queryClient = useQueryClient()
  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ['documents'] })
    queryClient.invalidateQueries({ queryKey: ['direction-overview'] })
    queryClient.invalidateQueries({ queryKey: ['historique'] })
  }

  return {
    create: useMutation({ mutationFn: createDocument, onSuccess: invalidate }),
    update: useMutation({
      mutationFn: ({ id, formData }) => updateDocument(id, formData),
      onSuccess: invalidate,
    }),
    submit: useMutation({ mutationFn: submitDocument, onSuccess: invalidate }),
    validate: useMutation({ mutationFn: validateDocument, onSuccess: invalidate }),
    reject: useMutation({
      mutationFn: ({ id, commentaire }) => rejectDocument(id, commentaire),
      onSuccess: invalidate,
    }),
    remove: useMutation({ mutationFn: deleteDocument, onSuccess: invalidate }),
  }
}
