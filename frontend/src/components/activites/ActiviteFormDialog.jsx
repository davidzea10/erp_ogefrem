import { Button, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, InputLabel, MenuItem, Select, Stack, TextField } from '@mui/material'
import { useEffect, useState } from 'react'
import PieceJointeField from '../common/PieceJointeField'
import { buildMultipartPayload } from '../../utils/formDataHelpers'

const EMPTY = {
  titre: '',
  description: '',
  date_debut: '',
  date_fin_prevue: '',
  priorite: 'normale',
  statut: 'planifie',
  responsable: '',
}

const PRIORITES = ['basse', 'normale', 'haute', 'urgente']
const STATUTS = ['planifie', 'en_cours', 'termine', 'suspendu']

function ActiviteFormDialog({ open, item, loading, onClose, onSave, allowAttachment = false }) {
  const [form, setForm] = useState(EMPTY)
  const [file, setFile] = useState(null)

  useEffect(() => {
    if (open) {
      setForm(
        item
          ? {
              titre: item.titre || '',
              description: item.description || '',
              date_debut: item.date_debut || '',
              date_fin_prevue: item.date_fin_prevue || '',
              priorite: item.priorite || 'normale',
              statut: item.statut || 'planifie',
              responsable: item.responsable || '',
            }
          : { ...EMPTY, date_debut: new Date().toISOString().slice(0, 10) },
      )
      setFile(null)
    }
  }, [open, item])

  const handleChange = (field) => (e) => setForm((p) => ({ ...p, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = allowAttachment ? buildMultipartPayload(form, file, 'piece_jointe') : form
    onSave(payload)
  }

  return (
    <Dialog open={open} onClose={loading ? undefined : onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{item ? 'Modifier l\'activité' : 'Nouvelle activité'}</DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Stack spacing={2}>
            <TextField label="Titre" required fullWidth value={form.titre} onChange={handleChange('titre')} />
            <TextField label="Description" fullWidth multiline minRows={2} value={form.description} onChange={handleChange('description')} />
            <Stack direction="row" spacing={2}>
              <TextField label="Date début" type="date" fullWidth value={form.date_debut} onChange={handleChange('date_debut')} InputLabelProps={{ shrink: true }} />
              <TextField label="Fin prévue" type="date" fullWidth value={form.date_fin_prevue} onChange={handleChange('date_fin_prevue')} InputLabelProps={{ shrink: true }} />
            </Stack>
            <Stack direction="row" spacing={2}>
              <FormControl fullWidth>
                <InputLabel>Priorité</InputLabel>
                <Select label="Priorité" value={form.priorite} onChange={handleChange('priorite')}>
                  {PRIORITES.map((p) => <MenuItem key={p} value={p} sx={{ textTransform: 'capitalize' }}>{p}</MenuItem>)}
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel>Statut</InputLabel>
                <Select label="Statut" value={form.statut} onChange={handleChange('statut')}>
                  {STATUTS.map((s) => <MenuItem key={s} value={s} sx={{ textTransform: 'capitalize' }}>{s.replace('_', ' ')}</MenuItem>)}
                </Select>
              </FormControl>
            </Stack>
            <TextField label="Responsable" fullWidth value={form.responsable} onChange={handleChange('responsable')} />
            {allowAttachment && (
              <PieceJointeField file={file} onFileChange={setFile} existingUrl={item?.piece_jointe} />
            )}
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} disabled={loading}>Annuler</Button>
          <Button type="submit" variant="contained" disabled={loading}>{loading ? 'Enregistrement…' : 'Enregistrer'}</Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}

export default ActiviteFormDialog
