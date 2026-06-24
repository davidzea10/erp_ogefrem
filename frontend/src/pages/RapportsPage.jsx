import {
  Alert,
  Box,
  Button,
  Card,
  Chip,
  CircularProgress,
  FormControl,
  IconButton,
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
  Tooltip,
  Typography,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined'
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import SendOutlinedIcon from '@mui/icons-material/SendOutlined'
import UndoOutlinedIcon from '@mui/icons-material/UndoOutlined'
import { useState } from 'react'
import AnimatedPage from '../components/common/AnimatedPage'
import ConfirmActionDialog from '../components/rapports/ConfirmActionDialog'
import RapportDetailDialog from '../components/rapports/RapportDetailDialog'
import RapportFormDialog from '../components/rapports/RapportFormDialog'
import RapportStatusBadge from '../components/rapports/RapportStatusBadge'
import { useToast } from '../context/ToastContext'
import { useAuth } from '../hooks/useAuth'
import { useRapportMutations, useRapports } from '../hooks/useRapports'
import { ogefremColors } from '../theme/palette'
import { canAttachWorkflowFiles } from '../utils/workflowHelpers'

const STATUT_FILTERS = [
  { value: '', label: 'Tous les statuts' },
  { value: 'draft', label: 'Brouillon' },
  { value: 'submitted', label: 'Soumis' },
  { value: 'validated', label: 'Validé' },
  { value: 'archived', label: 'Archivé' },
]

function isDirecteurAuthor(username = '') {
  return username === 'dg' || username.startsWith('dir_')
}

function RapportsPage() {
  const { user } = useAuth()
  const { showToast } = useToast()
  const isSousDir = user?.role === 'SOUS_DIR'
  const isDir = user?.role === 'DIR'

  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [statutFilter, setStatutFilter] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editingRapport, setEditingRapport] = useState(null)
  const [confirmAction, setConfirmAction] = useState(null)
  const [detailRapport, setDetailRapport] = useState(null)

  const { data, isLoading, isError, error } = useRapports({
    page: page + 1,
    statut: statutFilter || undefined,
  })
  const { create, update, submit, validate, reject, remove } = useRapportMutations()

  const rapports = data?.results ?? []
  const total = data?.count ?? 0
  const busy =
    create.isPending ||
    update.isPending ||
    submit.isPending ||
    validate.isPending ||
    reject.isPending ||
    remove.isPending

  const openCreate = () => {
    setEditingRapport(null)
    setFormOpen(true)
  }

  const openEdit = (rapport) => {
    setEditingRapport(rapport)
    setFormOpen(true)
  }

  const handleSave = async (form) => {
    try {
      if (editingRapport) {
        await update.mutateAsync({ id: editingRapport.id, payload: form })
        showToast('Rapport mis à jour.', 'success')
      } else {
        await create.mutateAsync(form)
        showToast('Brouillon enregistré.', 'success')
      }
      setFormOpen(false)
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const runConfirmAction = async () => {
    if (!confirmAction) return
    const { type, rapport } = confirmAction
    try {
      if (type === 'submit') {
        await submit.mutateAsync(rapport.id)
        showToast('Rapport soumis au directeur.', 'success')
      } else if (type === 'validate') {
        await validate.mutateAsync(rapport.id)
        showToast('Rapport validé.', 'success')
      } else if (type === 'reject') {
        await reject.mutateAsync({ id: rapport.id, commentaire: 'À réviser' })
        showToast('Rapport renvoyé en brouillon.', 'info')
      } else if (type === 'delete') {
        await remove.mutateAsync(rapport.id)
        showToast('Rapport supprimé.', 'success')
      }
      setConfirmAction(null)
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  /** Directeur : valide les rapports soumis OU ses propres brouillons */
  const canDirValidate = (rapport) => {
    if (!isDir) return false
    if (rapport.statut === 'submitted') return true
    if (rapport.statut === 'draft') {
      const author = rapport.auteur_username || ''
      return author === user?.username || isDirecteurAuthor(author)
    }
    return false
  }

  const canDirDelete = (rapport) => {
    if (!isDir) return false
    return ['draft', 'submitted'].includes(rapport.statut)
  }

  const canEdit = (rapport) => {
    if (rapport.statut === 'validated' || rapport.statut === 'archived') return false
    if (isDir) {
      const author = rapport.auteur_username || ''
      if (rapport.statut === 'draft' && author.startsWith('sous_dir_')) return false
      return true
    }
    if (isSousDir) return ['draft', 'submitted'].includes(rapport.statut)
    return false
  }

  return (
    <AnimatedPage>
      <Stack spacing={3}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'stretch', sm: 'center' }}
          spacing={2}
        >
          <Box>
            <Typography variant="h5" fontWeight={800} gutterBottom>
              Rapports — Direction {user?.directionCode}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {isSousDir &&
                'Créez un brouillon, joignez éventuellement un fichier (PDF, Word, image) puis soumettez au directeur.'}
              {isDir &&
                'Validez les éléments « Soumis » par le sous-directeur. Vos propres brouillons peuvent être validés directement.'}
            </Typography>
          </Box>
          {(isSousDir || isDir) && (
            <Button variant="contained" startIcon={<AddIcon />} onClick={openCreate}>
              Nouveau rapport
            </Button>
          )}
        </Stack>

        {isError && (
          <Alert severity="warning" variant="outlined">
            {error.message}
          </Alert>
        )}

        <Card variant="outlined" sx={{ borderRadius: 3 }}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}
          >
            <FormControl size="small" sx={{ minWidth: 180 }}>
              <InputLabel>Statut</InputLabel>
              <Select
                label="Statut"
                value={statutFilter}
                onChange={(e) => {
                  setStatutFilter(e.target.value)
                  setPage(0)
                }}
              >
                {STATUT_FILTERS.map((f) => (
                  <MenuItem key={f.value || 'all'} value={f.value}>
                    {f.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Chip
              label={`${total} rapport${total > 1 ? 's' : ''}`}
              variant="outlined"
              sx={{ alignSelf: 'center' }}
            />
            <Typography variant="caption" color="text.secondary" sx={{ alignSelf: 'center' }}>
              Cliquez sur une ligne pour voir le détail
            </Typography>
            {isDir && (
              <Button
                size="small"
                variant={statutFilter === 'submitted' ? 'contained' : 'outlined'}
                onClick={() => {
                  setStatutFilter('submitted')
                  setPage(0)
                }}
                sx={{ alignSelf: 'center' }}
              >
                À valider
              </Button>
            )}
          </Stack>

          {isLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
              <CircularProgress sx={{ color: ogefremColors.blue }} />
            </Box>
          ) : (
            <>
              <TableContainer sx={{ overflowX: 'auto' }}>
                <Table sx={{ minWidth: 720 }}>
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700 }}>Titre</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Période</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Type</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Statut</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Auteur</TableCell>
                      <TableCell sx={{ fontWeight: 700 }} align="right">
                        Actions
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {rapports.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                          <Typography color="text.secondary">Aucun rapport trouvé</Typography>
                        </TableCell>
                      </TableRow>
                    ) : (
                      rapports.map((rapport) => (
                        <TableRow
                          key={rapport.id}
                          hover
                          onClick={() => setDetailRapport(rapport)}
                          sx={{ cursor: 'pointer' }}
                        >
                          <TableCell>
                            <Typography variant="body2" fontWeight={600}>
                              {rapport.titre}
                            </Typography>
                            {rapport.resume && (
                              <Typography variant="caption" color="text.secondary" display="block">
                                {rapport.resume.length > 80
                                  ? `${rapport.resume.slice(0, 80)}…`
                                  : rapport.resume}
                              </Typography>
                            )}
                          </TableCell>
                          <TableCell>{rapport.periode}</TableCell>
                          <TableCell sx={{ textTransform: 'capitalize' }}>
                            {rapport.type_rapport || '—'}
                          </TableCell>
                          <TableCell>
                            <RapportStatusBadge statut={rapport.statut} />
                          </TableCell>
                          <TableCell>{rapport.auteur_username || '—'}</TableCell>
                          <TableCell align="right" onClick={(e) => e.stopPropagation()}>
                            <Stack
                              direction="row"
                              spacing={0.75}
                              justifyContent="flex-end"
                              flexWrap="wrap"
                              useFlexGap
                            >
                              {canEdit(rapport) && (
                                <Tooltip title="Modifier">
                                  <IconButton size="small" onClick={() => openEdit(rapport)}>
                                    <EditOutlinedIcon fontSize="small" />
                                  </IconButton>
                                </Tooltip>
                              )}

                              {isSousDir && rapport.statut === 'draft' && (
                                <Button
                                  size="small"
                                  variant="outlined"
                                  color="warning"
                                  startIcon={<SendOutlinedIcon />}
                                  onClick={() => setConfirmAction({ type: 'submit', rapport })}
                                >
                                  Soumettre
                                </Button>
                              )}

                              {isDir && canDirValidate(rapport) && (
                                <Button
                                  size="small"
                                  variant="contained"
                                  color="success"
                                  startIcon={<CheckCircleOutlinedIcon />}
                                  onClick={() => setConfirmAction({ type: 'validate', rapport })}
                                >
                                  Valider
                                </Button>
                              )}

                              {isDir && rapport.statut === 'submitted' && (
                                <Tooltip title="Renvoyer en brouillon">
                                  <IconButton
                                    size="small"
                                    color="error"
                                    onClick={() => setConfirmAction({ type: 'reject', rapport })}
                                  >
                                    <UndoOutlinedIcon fontSize="small" />
                                  </IconButton>
                                </Tooltip>
                              )}

                              {isDir && canDirDelete(rapport) && (
                                <Button
                                  size="small"
                                  variant="outlined"
                                  color="error"
                                  startIcon={<DeleteOutlinedIcon />}
                                  onClick={() => setConfirmAction({ type: 'delete', rapport })}
                                >
                                  Supprimer
                                </Button>
                              )}
                            </Stack>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </TableContainer>

              <TablePagination
                component="div"
                count={total}
                page={page}
                onPageChange={(_, p) => setPage(p)}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={(e) => {
                  setRowsPerPage(parseInt(e.target.value, 10))
                  setPage(0)
                }}
                rowsPerPageOptions={[5, 10, 20]}
                labelRowsPerPage="Lignes par page"
              />
            </>
          )}
        </Card>
      </Stack>

      <RapportFormDialog
        open={formOpen}
        rapport={editingRapport}
        loading={create.isPending || update.isPending}
        onClose={() => setFormOpen(false)}
        onSave={handleSave}
        allowAttachment={canAttachWorkflowFiles(user?.role)}
      />

      <RapportDetailDialog
        open={Boolean(detailRapport)}
        rapport={detailRapport}
        onClose={() => setDetailRapport(null)}
      />

      <ConfirmActionDialog
        open={Boolean(confirmAction)}
        title={
          confirmAction?.type === 'submit'
            ? 'Soumettre le rapport ?'
            : confirmAction?.type === 'validate'
              ? 'Valider le rapport ?'
            : confirmAction?.type === 'delete'
              ? 'Supprimer le rapport ?'
              : 'Renvoyer en brouillon ?'
        }
        message={
          confirmAction?.type === 'submit'
            ? `Le rapport « ${confirmAction?.rapport?.titre} » sera transmis au directeur pour validation.`
            : confirmAction?.type === 'validate'
              ? confirmAction?.rapport?.statut === 'draft'
                ? `Valider directement votre rapport « ${confirmAction?.rapport?.titre} » ?`
                : `Confirmez la validation du rapport « ${confirmAction?.rapport?.titre} » soumis par le sous-directeur.`
              : confirmAction?.type === 'delete'
                ? `Le rapport « ${confirmAction?.rapport?.titre} » sera définitivement supprimé. Cette action est irréversible.`
                : `Le rapport « ${confirmAction?.rapport?.titre} » sera renvoyé en brouillon au sous-directeur.`
        }
        confirmLabel={
          confirmAction?.type === 'submit'
            ? 'Soumettre'
            : confirmAction?.type === 'validate'
              ? 'Valider'
              : confirmAction?.type === 'delete'
                ? 'Supprimer'
                : 'Renvoyer'
        }
        confirmColor={
          confirmAction?.type === 'validate'
            ? 'success'
            : confirmAction?.type === 'delete' || confirmAction?.type === 'reject'
              ? 'error'
              : 'warning'
        }
        loading={busy}
        onClose={() => setConfirmAction(null)}
        onConfirm={runConfirmAction}
      />
    </AnimatedPage>
  )
}

export default RapportsPage
