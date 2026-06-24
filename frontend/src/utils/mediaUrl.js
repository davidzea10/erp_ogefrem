/**
 * URL absolue pour les fichiers MEDIA servis par Django.
 * En dev, le proxy Vite redirige /media → Django:8000.
 */
export function getMediaUrl(path) {
  if (!path) return null
  if (path.startsWith('http://') || path.startsWith('https://')) return path
  const base = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')
  const normalized = path.startsWith('/') ? path : `/${path}`
  if (base) return `${base}${normalized}`
  return normalized
}

export function getFileExtension(urlOrPath = '') {
  const path = urlOrPath.split('?')[0]
  const parts = path.split('.')
  return parts.length > 1 ? parts.pop().toLowerCase() : ''
}

export function isPdfFile(urlOrPath) {
  return getFileExtension(urlOrPath) === 'pdf'
}

export function isTextPreviewable(urlOrPath) {
  const ext = getFileExtension(urlOrPath)
  return ['txt', 'md', 'csv', 'json'].includes(ext)
}
