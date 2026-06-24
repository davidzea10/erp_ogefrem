import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField } from '@mui/material'
import { useEffect, useState } from 'react'

const EMPTY = {
  titre: '',
  date_reunion: '',
  participants: '',
  ordre_du_jour: '',
  decisions: '',
  resume: '',
}

function CompteRenduFormDialog({ open, item, loading, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY)

  useEffect(() => {
    if (open) {
      setForm(
        item
          ? {
              titre: item.titre || '',
              date_reunion: item.date_reunion || '',
              participants: item.participants || '',
              ordre_du_jour: item.ordre_du_jour || '',
              decisions: item.decisions || '',
              resume: item.resume || '',
            }
          : { ...EMPTY, date_reunion: new Date().toISOString().slice(0, 10) },
      )
    }
  }, [open, item])

  const handleChange = (field) => (e) => setForm((p) => ({ ...p, [field]: e.target.value }))
  const isReadOnly = item?.statut === 'validated' || item?.statut === 'archived'

  return (
    <Dialog open={open} onClose={loading ? undefined : onClose} maxWidth="md" fullWidth>
      <DialogTitle>{item ? 'Modifier le compte-rendu' : 'Nouveau compte-rendu'}</DialogTitle>
      <form onSubmit={(e) => { e.preventDefault(); onSave(form) }}>
        <DialogContent>
          <Stack spacing={2}>
            <TextField label="Titre" required fullWidth value={form.titre} onChange={handleChange('titre')} disabled={isReadOnly} />
            <TextField label="Date de réunion" type="date" required fullWidth value={form.date_reunion} onChange={handleChange('date_reunion')} disabled={isReadOnly} InputLabelProps={{ shrink: true }} />
            <TextField label="Participants" fullWidth multiline minRows={2} value={form.participants} onChange={handleChange('participants')} disabled={isReadOnly} />
            <TextField label="Ordre du jour" fullWidth multiline minRows={3} value={form.ordre_du_jour} onChange={handleChange('ordre_du_jour')} disabled={isReadOnly} />
            <TextField label="Décisions" fullWidth multiline minRows={3} value={form.decisions} onChange={handleChange('decisions')} disabled={isReadOnly} />
            <TextField label="Résumé" fullWidth multiline minRows={2} value={form.resume} onChange={handleChange('resume')} disabled={isReadOnly} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} disabled={loading}>{isReadOnly ? 'Fermer' : 'Annuler'}</Button>
          {!isReadOnly && <Button type="submit" variant="contained" disabled={loading}>{loading ? 'Enregistrement…' : 'Enregistrer brouillon'}</Button>}
        </DialogActions>
      </form>
    </Dialog>
  )
}

export default CompteRenduFormDialog
