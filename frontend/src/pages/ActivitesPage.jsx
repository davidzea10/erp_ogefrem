import {
  Alert,
  Box,
  Button,
  Card,
  Chip,
  CircularProgress,
  FormControl,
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
  Typography,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import { useState } from 'react'
import ActiviteDetailDialog from '../components/activites/ActiviteDetailDialog'
import ActiviteFormDialog from '../components/activites/ActiviteFormDialog'
import AnimatedPage from '../components/common/AnimatedPage'
import { PrioriteChip, StatusChip } from '../components/direction/EntityDataTable'
import ConfirmActionDialog from '../components/rapports/ConfirmActionDialog'
import { useToast } from '../context/ToastContext'
import { useAuth } from '../hooks/useAuth'
import { useActiviteMutations, useActivites } from '../hooks/useActivites'
import { ogefremColors } from '../theme/palette'
import { canAttachWorkflowFiles } from '../utils/workflowHelpers'

const STATUT_FILTERS = [
  { value: '', label: 'Tous' },
  { value: 'planifie', label: 'Planifié' },
  { value: 'en_cours', label: 'En cours' },
  { value: 'termine', label: 'Terminé' },
  { value: 'suspendu', label: 'Suspendu' },
]

const PRIORITE_FILTERS = [
  { value: '', label: 'Toutes priorités' },
  { value: 'basse', label: 'Basse' },
  { value: 'normale', label: 'Normale' },
  { value: 'haute', label: 'Haute' },
  { value: 'urgente', label: 'Urgente' },
]

function ActivitesPage() {
  const { user } = useAuth()
  const { showToast } = useToast()
  const isDir = user?.role === 'DIR'
  const canManage = ['DIR', 'SOUS_DIR'].includes(user?.role)

  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [statutFilter, setStatutFilter] = useState('')
  const [prioriteFilter, setPrioriteFilter] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [toDelete, setToDelete] = useState(null)
  const [detail, setDetail] = useState(null)

  const { data, isLoading, isError, error } = useActivites({
    page: page + 1,
    statut: statutFilter || undefined,
    priorite: prioriteFilter || undefined,
  })
  const { create, update, remove } = useActiviteMutations()

  const items = data?.results ?? []
  const total = data?.count ?? 0

  const handleSave = async (form) => {
    try {
      if (editing) {
        await update.mutateAsync({ id: editing.id, payload: form })
        showToast('Activité mise à jour.', 'success')
      } else {
        await create.mutateAsync(form)
        showToast('Activité créée.', 'success')
      }
      setFormOpen(false)
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const handleDelete = async () => {
    if (!toDelete) return
    try {
      await remove.mutateAsync(toDelete.id)
      showToast('Activité supprimée.', 'success')
      setToDelete(null)
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  return (
    <AnimatedPage>
      <Stack spacing={3}>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} spacing={2}>
          <Box>
            <Typography variant="h5" fontWeight={800}>Activités — {user?.directionCode}</Typography>
            <Typography variant="body2" color="text.secondary">Suivi des actions — filtrez par échéance et priorité.</Typography>
          </Box>
          {canManage && (
            <Button variant="contained" startIcon={<AddIcon />} onClick={() => { setEditing(null); setFormOpen(true) }}>Nouvelle activité</Button>
          )}
        </Stack>

        {isError && <Alert severity="warning">{error.message}</Alert>}

        <Card variant="outlined" sx={{ borderRadius: 3 }}>
          <Stack direction="row" spacing={2} sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }} flexWrap="wrap">
            <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel>Statut</InputLabel>
              <Select label="Statut" value={statutFilter} onChange={(e) => { setStatutFilter(e.target.value); setPage(0) }}>
                {STATUT_FILTERS.map((f) => <MenuItem key={f.value || 'all'} value={f.value}>{f.label}</MenuItem>)}
              </Select>
            </FormControl>
            <FormControl size="small" sx={{ minWidth: 160 }}>
              <InputLabel>Priorité</InputLabel>
              <Select label="Priorité" value={prioriteFilter} onChange={(e) => { setPrioriteFilter(e.target.value); setPage(0) }}>
                {PRIORITE_FILTERS.map((f) => <MenuItem key={f.value || 'all'} value={f.value}>{f.label}</MenuItem>)}
              </Select>
            </FormControl>
            <Chip label={`${total} activité(s)`} variant="outlined" />
            <Button size="small" variant={statutFilter === 'en_cours' ? 'contained' : 'outlined'} onClick={() => { setStatutFilter('en_cours'); setPage(0) }}>En cours</Button>
          </Stack>

          {isLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}><CircularProgress sx={{ color: ogefremColors.blue }} /></Box>
          ) : (
            <>
              <TableContainer sx={{ overflowX: 'auto' }}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      {['Titre', 'Priorité', 'Statut', 'Responsable', 'Début', 'Fin prévue', 'Actions'].map((h) => (
                        <TableCell key={h} sx={{ fontWeight: 700 }} align={h === 'Actions' ? 'right' : 'left'}>{h}</TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {items.map((row) => (
                      <TableRow key={row.id} hover onClick={() => setDetail(row)} sx={{ cursor: 'pointer' }}>
                        <TableCell><Typography variant="body2" fontWeight={600}>{row.titre}</Typography></TableCell>
                        <TableCell><PrioriteChip priorite={row.priorite} /></TableCell>
                        <TableCell><StatusChip statut={row.statut} /></TableCell>
                        <TableCell>{row.responsable || '—'}</TableCell>
                        <TableCell>{row.date_debut || '—'}</TableCell>
                        <TableCell>{row.date_fin_prevue || '—'}</TableCell>
                        <TableCell align="right" onClick={(e) => e.stopPropagation()}>
                          <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                            {canManage && (
                              <Button size="small" startIcon={<EditOutlinedIcon />} onClick={() => { setEditing(row); setFormOpen(true) }}>Modifier</Button>
                            )}
                            {isDir && (
                              <Button size="small" color="error" variant="outlined" startIcon={<DeleteOutlinedIcon />} onClick={() => setToDelete(row)}>Supprimer</Button>
                            )}
                          </Stack>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              <TablePagination component="div" count={total} page={page} onPageChange={(_, p) => setPage(p)}
                rowsPerPage={rowsPerPage} onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0) }} rowsPerPageOptions={[5, 10, 20]} labelRowsPerPage="Lignes par page" />
            </>
          )}
        </Card>
      </Stack>

      <ActiviteFormDialog open={formOpen} item={editing} loading={create.isPending || update.isPending} onClose={() => setFormOpen(false)} onSave={handleSave} allowAttachment={canAttachWorkflowFiles(user?.role)} />
      <ActiviteDetailDialog open={Boolean(detail)} item={detail} onClose={() => setDetail(null)} />
      <ConfirmActionDialog open={Boolean(toDelete)} title="Supprimer l'activité ?"
        message={`Supprimer « ${toDelete?.titre} » ?`} confirmLabel="Supprimer" confirmColor="error"
        loading={remove.isPending} onClose={() => setToDelete(null)} onConfirm={handleDelete} />
    </AnimatedPage>
  )
}

export default ActivitesPage
