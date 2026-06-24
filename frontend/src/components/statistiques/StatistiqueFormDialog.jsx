import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from '@mui/material'
import { useEffect, useState } from 'react'
import PieceJointeField from '../common/PieceJointeField'
import { buildMultipartPayload } from '../../utils/formDataHelpers'

const EMPTY = {
  indicateur: '',
  libelle: '',
  periode: '',
  valeur: '',
  unite: '',
  commentaire: '',
}

function StatistiqueFormDialog({ open, item, loading, onClose, onSave, allowAttachment = false }) {
  const [form, setForm] = useState(EMPTY)
  const [file, setFile] = useState(null)

  useEffect(() => {
    if (open) {
      setForm(
        item
          ? {
              indicateur: item.indicateur || '',
              libelle: item.libelle || '',
              periode: item.periode || '',
              valeur: String(item.valeur ?? ''),
              unite: item.unite || '',
              commentaire: item.commentaire || '',
            }
          : { ...EMPTY, periode: new Date().toISOString().slice(0, 7) },
      )
      setFile(null)
    }
  }, [open, item])

  const handleChange = (field) => (e) => setForm((p) => ({ ...p, [field]: e.target.value }))
  const isReadOnly = item?.statut === 'validated' || item?.statut === 'archived'

  const handleSubmit = (e) => {
    e.preventDefault()
    const fields = { ...form, valeur: parseFloat(form.valeur) || 0 }
    const payload = allowAttachment ? buildMultipartPayload(fields, file, 'piece_jointe') : fields
    onSave(payload)
  }

  return (
    <Dialog open={open} onClose={loading ? undefined : onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{item ? 'Modifier la statistique' : 'Nouvelle statistique'}</DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Stack spacing={2}>
            <TextField label="Indicateur (code)" required fullWidth value={form.indicateur} onChange={handleChange('indicateur')} disabled={isReadOnly} placeholder="effectif_total" />
            <TextField label="Libellé" required fullWidth value={form.libelle} onChange={handleChange('libelle')} disabled={isReadOnly} />
            <Stack direction="row" spacing={2}>
              <TextField label="Période" required fullWidth value={form.periode} onChange={handleChange('periode')} disabled={isReadOnly} placeholder="2026-06" />
              <TextField label="Unité" fullWidth value={form.unite} onChange={handleChange('unite')} disabled={isReadOnly} placeholder="%, USD, agents" />
            </Stack>
            <TextField label="Valeur" required type="number" fullWidth value={form.valeur} onChange={handleChange('valeur')} disabled={isReadOnly} inputProps={{ step: '0.01' }} />
            <TextField label="Commentaire" fullWidth multiline minRows={2} value={form.commentaire} onChange={handleChange('commentaire')} disabled={isReadOnly} />
            {allowAttachment && !isReadOnly && (
              <PieceJointeField file={file} onFileChange={setFile} existingUrl={item?.piece_jointe} />
            )}
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} disabled={loading}>{isReadOnly ? 'Fermer' : 'Annuler'}</Button>
          {!isReadOnly && (
            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? 'Enregistrement…' : 'Enregistrer brouillon'}
            </Button>
          )}
        </DialogActions>
      </form>
    </Dialog>
  )
}

export default StatistiqueFormDialog
