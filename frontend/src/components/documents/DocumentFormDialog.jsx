import UploadFileOutlinedIcon from '@mui/icons-material/UploadFileOutlined'
import {
  Alert,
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
  Typography,
} from '@mui/material'
import { useEffect, useState } from 'react'
import { DOCUMENT_TYPES } from '../../services/documentService'

const EMPTY = {
  titre: '',
  type_document: 'note',
  description: '',
  mots_cles: '',
}

function DocumentFormDialog({ open, item, loading, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY)
  const [file, setFile] = useState(null)
  const [fileError, setFileError] = useState('')

  useEffect(() => {
    if (open) {
      setForm(
        item
          ? {
              titre: item.titre || '',
              type_document: item.type_document || 'note',
              description: item.description || '',
              mots_cles: item.mots_cles || '',
            }
          : { ...EMPTY },
      )
      setFile(null)
      setFileError('')
    }
  }, [open, item])

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleFile = (e) => {
    const selected = e.target.files?.[0]
    setFile(selected || null)
    setFileError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!item && !file) {
      setFileError('Le fichier est obligatoire pour un nouveau document.')
      return
    }
    const formData = new FormData()
    formData.append('titre', form.titre)
    formData.append('type_document', form.type_document)
    formData.append('description', form.description)
    formData.append('mots_cles', form.mots_cles)
    if (file) formData.append('fichier', file)
    onSave({ formData, isEdit: Boolean(item) })
  }

  const isReadOnly = item?.statut === 'validated' || item?.statut === 'archived'

  return (
    <Dialog open={open} onClose={loading ? undefined : onClose} maxWidth="md" fullWidth>
      <DialogTitle>{item ? 'Modifier le document' : 'Nouveau document'}</DialogTitle>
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
            <FormControl fullWidth disabled={isReadOnly}>
              <InputLabel>Type de document</InputLabel>
              <Select
                label="Type de document"
                value={form.type_document}
                onChange={handleChange('type_document')}
              >
                {DOCUMENT_TYPES.map((t) => (
                  <MenuItem key={t.value} value={t.value}>
                    {t.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label="Description"
              fullWidth
              multiline
              minRows={2}
              value={form.description}
              onChange={handleChange('description')}
              disabled={isReadOnly}
            />
            <TextField
              label="Mots-clés"
              fullWidth
              placeholder="séparés par des virgules"
              helperText="Facilite la recherche documentaire"
              value={form.mots_cles}
              onChange={handleChange('mots_cles')}
              disabled={isReadOnly}
            />
            {!isReadOnly && (
              <Stack spacing={1}>
                <Button variant="outlined" component="label" startIcon={<UploadFileOutlinedIcon />}>
                  {file ? file.name : item?.fichier ? 'Remplacer le fichier' : 'Choisir un fichier'}
                  <input type="file" hidden onChange={handleFile} accept=".pdf,.txt,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg" />
                </Button>
                {item?.fichier && !file && (
                  <Typography variant="caption" color="text.secondary">
                    Fichier actuel conservé si aucun remplacement.
                  </Typography>
                )}
                {fileError && <Alert severity="error">{fileError}</Alert>}
              </Stack>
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

export default DocumentFormDialog
