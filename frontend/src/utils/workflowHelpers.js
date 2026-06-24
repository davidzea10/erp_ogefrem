export function canAttachWorkflowFiles(role) {
  return role === 'DIR' || role === 'SOUS_DIR'
}

export function isDirecteurAuthor(username = '') {
  return username.startsWith('dir_')
}

export const WORKFLOW_STATUT_FILTERS = [
  { value: '', label: 'Tous les statuts' },
  { value: 'draft', label: 'Brouillon' },
  { value: 'submitted', label: 'Soumis' },
  { value: 'validated', label: 'Validé' },
  { value: 'archived', label: 'Archivé' },
]

export function canDirValidateWorkflow(item, user, isDir) {
  if (!isDir) return false
  if (item.statut === 'submitted') return true
  if (item.statut === 'draft') {
    const author = item.auteur_username || ''
    return author === user?.username || isDirecteurAuthor(author)
  }
  return false
}

export function canDirDeleteWorkflow(item, isDir) {
  return isDir && ['draft', 'submitted'].includes(item.statut)
}

export function canEditWorkflow(item, user, isDir, isSousDir) {
  if (item.statut === 'validated' || item.statut === 'archived') return false
  const author = item.auteur_username || ''
  if (isDir) {
    if (item.statut === 'draft' && author.startsWith('sous_dir_')) return false
    return true
  }
  if (isSousDir) return author === user?.username && ['draft', 'submitted'].includes(item.statut)
  return false
}

export function exportCsv(filename, rows, columns) {
  const header = columns.map((c) => c.label).join(';')
  const lines = rows.map((row) =>
    columns.map((c) => {
      const val = c.getValue ? c.getValue(row) : row[c.key]
      const text = val == null ? '' : String(val).replace(/"/g, '""')
      return `"${text}"`
    }).join(';'),
  )
  const blob = new Blob([`\uFEFF${header}\n${lines.join('\n')}`], {
    type: 'text/csv;charset=utf-8;',
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
