import AddIcon from '@mui/icons-material/Add'
import AttachFileOutlinedIcon from '@mui/icons-material/AttachFileOutlined'
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined'
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined'
import {
  Alert,
  Box,
  Button,
  Card,
  Chip,
  CircularProgress,
  FormControl,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from '@mui/material'
import { useState } from 'react'
import AnimatedPage from '../components/common/AnimatedPage'
import DocumentDetailDialog from '../components/documents/DocumentDetailDialog'
import DocumentFormDialog from '../components/documents/DocumentFormDialog'
import ConfirmActionDialog from '../components/rapports/ConfirmActionDialog'
import RapportStatusBadge from '../components/rapports/RapportStatusBadge'
import WorkflowActionButtons from '../components/workflow/WorkflowActionButtons'
import { useToast } from '../context/ToastContext'
import { useAuth } from '../hooks/useAuth'
import { useDocumentMutations, useDocuments } from '../hooks/useDocuments'
import { DOCUMENT_TYPES } from '../services/documentService'
import { exportCsv, WORKFLOW_STATUT_FILTERS } from '../utils/workflowHelpers'
import { getMediaUrl } from '../utils/mediaUrl'
import { ogefremColors } from '../theme/palette'

function DocumentsPage() {
  const { user } = useAuth()
  const { showToast } = useToast()
  const isSousDir = user?.role === 'SOUS_DIR'
  const isDir = user?.role === 'DIR'

  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [statutFilter, setStatutFilter] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [search, setSearch] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [confirmAction, setConfirmAction] = useState(null)
  const [detail, setDetail] = useState(null)

  const listParams = {
    page: page + 1,
    statut: statutFilter || undefined,
    type_document: typeFilter || undefined,
    search: search.trim() || undefined,
  }

  const { data, isLoading, isError, error } = useDocuments(listParams)
  const { create, update, submit, validate, reject, remove } = useDocumentMutations()

  const items = data?.results ?? []
  const total = data?.count ?? 0
  const busy =
    create.isPending ||
    update.isPending ||
    submit.isPending ||
    validate.isPending ||
    reject.isPending ||
    remove.isPending

  const handleSave = async ({ formData, isEdit }) => {
    try {
      if (isEdit) {
        await update.mutateAsync({ id: editing.id, formData })
        showToast('Document mis à jour.', 'success')
      } else {
        await create.mutateAsync(formData)
        showToast('Brouillon enregistré.', 'success')
      }
      setFormOpen(false)
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const runConfirm = async () => {
    if (!confirmAction) return
    const { type, item } = confirmAction
    try {
      if (type === 'submit') await submit.mutateAsync(item.id)
      else if (type === 'validate') await validate.mutateAsync(item.id)
      else if (type === 'reject') await reject.mutateAsync({ id: item.id, commentaire: 'À réviser' })
      else if (type === 'delete') await remove.mutateAsync(item.id)
      showToast('Opération réussie.', 'success')
      setConfirmAction(null)
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const handleExport = () => {
    exportCsv(`documents_${user?.directionCode}.csv`, items, [
      { key: 'titre', label: 'Titre' },
      { key: 'type_document', label: 'Type' },
      { key: 'statut', label: 'Statut' },
      { key: 'mots_cles', label: 'Mots-clés' },
      { key: 'auteur_username', label: 'Auteur' },
    ])
  }

  return (
    <AnimatedPage>
      <Stack spacing={3}>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} spacing={2}>
          <Box>
            <Typography variant="h5" fontWeight={800}>Documents — {user?.directionCode}</Typography>
            <Typography variant="body2" color="text.secondary">
              Dépôt, workflow de validation et consultation des pièces jointes.
            </Typography>
          </Box>
          <Stack direction="row" spacing={1}>
            <Button variant="outlined" startIcon={<FileDownloadOutlinedIcon />} onClick={handleExport} disabled={!items.length}>
              Export CSV
            </Button>
            {(isSousDir || isDir) && (
              <Button variant="contained" startIcon={<AddIcon />} onClick={() => { setEditing(null); setFormOpen(true) }}>
                Nouveau document
              </Button>
            )}
          </Stack>
        </Stack>

        {isError && <Alert severity="warning">{error.message}</Alert>}

        <Card variant="outlined" sx={{ borderRadius: 3 }}>
          <Stack direction="row" spacing={2} sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }} flexWrap="wrap" useFlexGap>
            <TextField
              size="small"
              placeholder="Rechercher…"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(0) }}
              sx={{ minWidth: 200 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchOutlinedIcon fontSize="small" color="action" />
                  </InputAdornment>
                ),
              }}
            />
            <FormControl size="small" sx={{ minWidth: 160 }}>
              <InputLabel>Statut</InputLabel>
              <Select label="Statut" value={statutFilter} onChange={(e) => { setStatutFilter(e.target.value); setPage(0) }}>
                {WORKFLOW_STATUT_FILTERS.map((f) => <MenuItem key={f.value || 'all'} value={f.value}>{f.label}</MenuItem>)}
              </Select>
            </FormControl>
            <FormControl size="small" sx={{ minWidth: 160 }}>
              <InputLabel>Type</InputLabel>
              <Select label="Type" value={typeFilter} onChange={(e) => { setTypeFilter(e.target.value); setPage(0) }}>
                <MenuItem value="">Tous les types</MenuItem>
                {DOCUMENT_TYPES.map((t) => <MenuItem key={t.value} value={t.value}>{t.label}</MenuItem>)}
              </Select>
            </FormControl>
            <Chip label={`${total} document(s)`} variant="outlined" />
            {isDir && (
              <Button size="small" variant={statutFilter === 'submitted' ? 'contained' : 'outlined'} onClick={() => { setStatutFilter('submitted'); setPage(0) }}>
                À valider
              </Button>
            )}
          </Stack>

          {isLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}><CircularProgress sx={{ color: ogefremColors.blue }} /></Box>
          ) : (
            <>
              <TableContainer sx={{ overflowX: 'auto' }}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      {['Titre', 'Type', 'Fichier', 'Statut', 'Auteur', 'Actions'].map((h) => (
                        <TableCell key={h} sx={{ fontWeight: 700 }} align={h === 'Actions' ? 'right' : 'left'}>{h}</TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {items.map((row) => (
                      <TableRow key={row.id} hover onClick={() => setDetail(row)} sx={{ cursor: 'pointer' }}>
                        <TableCell>
                          <Typography variant="body2" fontWeight={600}>{row.titre}</Typography>
                          {row.mots_cles && (
                            <Typography variant="caption" color="text.secondary" display="block">
                              {row.mots_cles.length > 60 ? `${row.mots_cles.slice(0, 60)}…` : row.mots_cles}
                            </Typography>
                          )}
                        </TableCell>
                        <TableCell sx={{ textTransform: 'capitalize' }}>{row.type_document || '—'}</TableCell>
                        <TableCell onClick={(e) => e.stopPropagation()}>
                          {row.fichier ? (
                            <Button
                              size="small"
                              startIcon={<AttachFileOutlinedIcon />}
                              href={getMediaUrl(row.fichier)}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Ouvrir
                            </Button>
                          ) : '—'}
                        </TableCell>
                        <TableCell><RapportStatusBadge statut={row.statut} /></TableCell>
                        <TableCell>{row.auteur_username || '—'}</TableCell>
                        <TableCell align="right" onClick={(e) => e.stopPropagation()}>
                          <WorkflowActionButtons
                            item={row}
                            user={user}
                            isDir={isDir}
                            isSousDir={isSousDir}
                            onEdit={(i) => { setEditing(i); setFormOpen(true) }}
                            onSubmit={(i) => setConfirmAction({ type: 'submit', item: i })}
                            onValidate={(i) => setConfirmAction({ type: 'validate', item: i })}
                            onReject={(i) => setConfirmAction({ type: 'reject', item: i })}
                            onDelete={(i) => setConfirmAction({ type: 'delete', item: i })}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              <TablePagination
                component="div"
                count={total}
                page={page}
                onPageChange={(_, p) => setPage(p)}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0) }}
                rowsPerPageOptions={[5, 10, 20]}
                labelRowsPerPage="Lignes par page"
              />
            </>
          )}
        </Card>
      </Stack>

      <DocumentFormDialog open={formOpen} item={editing} loading={create.isPending || update.isPending} onClose={() => setFormOpen(false)} onSave={handleSave} />
      <DocumentDetailDialog open={Boolean(detail)} item={detail} onClose={() => setDetail(null)} />
      <ConfirmActionDialog open={Boolean(confirmAction)} title="Confirmer l'action" message="Confirmez cette opération." confirmLabel="Confirmer"
        loading={busy} onClose={() => setConfirmAction(null)} onConfirm={runConfirm} />
    </AnimatedPage>
  )
}

export default DocumentsPage
