/** Types de fichiers acceptés pour les pièces jointes directeur. */
export const PIECE_JOINTE_ACCEPT = '.pdf,.doc,.docx,.png,.jpg,.jpeg,.webp,.gif'

export function buildMultipartPayload(fields, file, fileFieldName = 'piece_jointe') {
  if (!file) return fields
  const formData = new FormData()
  Object.entries(fields).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      formData.append(key, value)
    }
  })
  formData.append(fileFieldName, file)
  return formData
}

export function multipartHeaders() {
  return { 'Content-Type': 'multipart/form-data' }
}
