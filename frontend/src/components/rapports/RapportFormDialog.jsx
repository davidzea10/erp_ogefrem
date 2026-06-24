import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from '@mui/material'
import { useEffect, useState } from 'react'
import PieceJointeField from '../common/PieceJointeField'
import { buildMultipartPayload } from '../../utils/formDataHelpers'

const EMPTY = {
  titre: '',
  periode: '',
  type_rapport: 'mensuel',
  resume: '',
  contenu: '',
}

const TYPES = [
  { value: 'mensuel', label: 'Mensuel' },
  { value: 'trimestriel', label: 'Trimestriel' },
  { value: 'annuel', label: 'Annuel' },
]

function RapportFormDialog({ open, rapport, loading, onClose, onSave, allowAttachment = false }) {
  const [form, setForm] = useState(EMPTY)
  const [file, setFile] = useState(null)

  useEffect(() => {
    if (open) {
      setForm(
        rapport
          ? {
              titre: rapport.titre || '',
              periode: rapport.periode || '',
              type_rapport: rapport.type_rapport || 'mensuel',
              resume: rapport.resume || '',
              contenu: rapport.contenu || '',
            }
          : { ...EMPTY, periode: new Date().toISOString().slice(0, 7) },
      )
      setFile(null)
    }
  }, [open, rapport])

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = allowAttachment
      ? buildMultipartPayload(form, file, 'fichier_pdf')
      : form
    onSave(payload)
  }

  const isReadOnly = rapport?.statut === 'validated' || rapport?.statut === 'archived'

  return (
    <Dialog open={open} onClose={loading ? undefined : onClose} maxWidth="md" fullWidth>
      <DialogTitle>{rapport ? 'Modifier le rapport' : 'Nouveau rapport'}</DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Stack spacing={2.5} sx={{ pt: 0.5 }}>
            <TextField
              label="Titre"
              required
              fullWidth
              value={form.titre}
              onChange={handleChange('titre')}
              disabled={isReadOnly}
            />
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                label="Période"
                required
                fullWidth
                placeholder="2026-06"
                helperText="Format : AAAA-MM ou T1-2026"
                value={form.periode}
                onChange={handleChange('periode')}
                disabled={isReadOnly}
              />
              <FormControl fullWidth disabled={isReadOnly}>
                <InputLabel>Type</InputLabel>
                <Select
                  label="Type"
                  value={form.type_rapport}
                  onChange={handleChange('type_rapport')}
                >
                  {TYPES.map((t) => (
                    <MenuItem key={t.value} value={t.value}>
                      {t.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Stack>
            <TextField
              label="Résumé"
              fullWidth
              multiline
              minRows={2}
              value={form.resume}
              onChange={handleChange('resume')}
              disabled={isReadOnly}
            />
            <TextField
              label="Contenu"
              fullWidth
              multiline
              minRows={6}
              value={form.contenu}
              onChange={handleChange('contenu')}
              disabled={isReadOnly}
            />
            {allowAttachment && !isReadOnly && (
              <PieceJointeField
                file={file}
                onFileChange={setFile}
                existingUrl={rapport?.fichier_pdf}
              />
            )}
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} disabled={loading}>
            {isReadOnly ? 'Fermer' : 'Annuler'}
          </Button>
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

export default RapportFormDialog
