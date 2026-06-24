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
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined'
import { useState } from 'react'
import AnimatedPage from '../components/common/AnimatedPage'
import ConfirmActionDialog from '../components/rapports/ConfirmActionDialog'
import RapportStatusBadge from '../components/rapports/RapportStatusBadge'
import StatistiqueDetailDialog from '../components/statistiques/StatistiqueDetailDialog'
import StatistiqueFormDialog from '../components/statistiques/StatistiqueFormDialog'
import StatistiquesChartsPanel from '../components/statistiques/StatistiquesChartsPanel'
import WorkflowActionButtons from '../components/workflow/WorkflowActionButtons'
import { useToast } from '../context/ToastContext'
import { useAuth } from '../hooks/useAuth'
import { useStatistiqueMutations, useStatistiques } from '../hooks/useStatistiques'
import { exportCsv, WORKFLOW_STATUT_FILTERS, canAttachWorkflowFiles } from '../utils/workflowHelpers'
import { ogefremColors } from '../theme/palette'

function StatistiquesPage() {
  const { user } = useAuth()
  const { showToast } = useToast()
  const isSousDir = user?.role === 'SOUS_DIR'
  const isDir = user?.role === 'DIR'

  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [statutFilter, setStatutFilter] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [confirmAction, setConfirmAction] = useState(null)
  const [detail, setDetail] = useState(null)

  const listParams = { page: page + 1, statut: statutFilter || undefined }
  const chartParams = { page: 1, page_size: 100, statut: statutFilter || undefined }

  const { data, isLoading, isError, error } = useStatistiques(listParams)
  const { data: chartData } = useStatistiques(chartParams)
  const { create, update, submit, validate, reject, remove } = useStatistiqueMutations()

  const items = data?.results ?? []
  const chartItems = chartData?.results ?? items
  const total = data?.count ?? 0
  const busy = create.isPending || update.isPending || submit.isPending || validate.isPending || reject.isPending || remove.isPending

  const handleSave = async (form) => {
    try {
      if (editing) {
        await update.mutateAsync({ id: editing.id, payload: form })
        showToast('Statistique mise à jour.', 'success')
      } else {
        await create.mutateAsync(form)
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
    exportCsv(`statistiques_${user?.directionCode}.csv`, items, [
      { key: 'indicateur', label: 'Indicateur' },
      { key: 'libelle', label: 'Libellé' },
      { key: 'periode', label: 'Période' },
      { key: 'valeur', label: 'Valeur' },
      { key: 'unite', label: 'Unité' },
      { key: 'statut', label: 'Statut' },
    ])
  }

  return (
    <AnimatedPage>
      <Stack spacing={3}>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} spacing={2}>
          <Box>
            <Typography variant="h5" fontWeight={800}>Statistiques — {user?.directionCode}</Typography>
            <Typography variant="body2" color="text.secondary">Indicateurs par période — pièce jointe optionnelle (PDF, Word, image).</Typography>
          </Box>
          <Stack direction="row" spacing={1}>
            <Button variant="outlined" startIcon={<FileDownloadOutlinedIcon />} onClick={handleExport} disabled={!items.length}>Export CSV</Button>
            {(isSousDir || isDir) && <Button variant="contained" startIcon={<AddIcon />} onClick={() => { setEditing(null); setFormOpen(true) }}>Nouvelle statistique</Button>}
          </Stack>
        </Stack>

        {isError && <Alert severity="warning">{error.message}</Alert>}

        <StatistiquesChartsPanel items={chartItems} title="Tableau de bord des indicateurs" />

        <Card variant="outlined" sx={{ borderRadius: 3 }}>
          <Stack direction="row" spacing={2} sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }} flexWrap="wrap">
            <FormControl size="small" sx={{ minWidth: 180 }}>
              <InputLabel>Statut</InputLabel>
              <Select label="Statut" value={statutFilter} onChange={(e) => { setStatutFilter(e.target.value); setPage(0) }}>
                {WORKFLOW_STATUT_FILTERS.map((f) => <MenuItem key={f.value || 'all'} value={f.value}>{f.label}</MenuItem>)}
              </Select>
            </FormControl>
            <Chip label={`${total} entrée(s)`} variant="outlined" />
            {isDir && <Button size="small" variant={statutFilter === 'submitted' ? 'contained' : 'outlined'} onClick={() => { setStatutFilter('submitted'); setPage(0) }}>À valider</Button>}
          </Stack>

          {isLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}><CircularProgress sx={{ color: ogefremColors.blue }} /></Box>
          ) : (
            <>
              <TableContainer sx={{ overflowX: 'auto' }}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      {['Indicateur', 'Libellé', 'Période', 'Valeur', 'Statut', 'Auteur', 'Actions'].map((h) => (
                        <TableCell key={h} sx={{ fontWeight: 700 }} align={h === 'Actions' ? 'right' : 'left'}>{h}</TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {items.map((row) => (
                      <TableRow key={row.id} hover onClick={() => setDetail(row)} sx={{ cursor: 'pointer' }}>
                        <TableCell>{row.indicateur}</TableCell>
                        <TableCell>{row.libelle}</TableCell>
                        <TableCell>{row.periode}</TableCell>
                        <TableCell><strong>{row.valeur}</strong> {row.unite}</TableCell>
                        <TableCell><RapportStatusBadge statut={row.statut} /></TableCell>
                        <TableCell>{row.auteur_username || '—'}</TableCell>
                        <TableCell align="right" onClick={(e) => e.stopPropagation()}>
                          <WorkflowActionButtons item={row} user={user} isDir={isDir} isSousDir={isSousDir}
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
              <TablePagination component="div" count={total} page={page} onPageChange={(_, p) => setPage(p)}
                rowsPerPage={rowsPerPage} onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0) }} rowsPerPageOptions={[5, 10, 20]} labelRowsPerPage="Lignes par page" />
            </>
          )}
        </Card>
      </Stack>

      <StatistiqueFormDialog open={formOpen} item={editing} loading={create.isPending || update.isPending} onClose={() => setFormOpen(false)} onSave={handleSave} allowAttachment={canAttachWorkflowFiles(user?.role)} />
      <StatistiqueDetailDialog open={Boolean(detail)} item={detail} onClose={() => setDetail(null)} />
      <ConfirmActionDialog open={Boolean(confirmAction)} title="Confirmer l'action" message="Confirmez cette opération." confirmLabel="Confirmer"
        loading={busy} onClose={() => setConfirmAction(null)} onConfirm={runConfirm} />
    </AnimatedPage>
  )
}

export default StatistiquesPage
