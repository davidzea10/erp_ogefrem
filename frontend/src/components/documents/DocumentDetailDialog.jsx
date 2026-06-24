import CloseIcon from '@mui/icons-material/Close'
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined'
import OpenInNewOutlinedIcon from '@mui/icons-material/OpenInNewOutlined'
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  Stack,
  Typography,
} from '@mui/material'
import { useEffect, useState } from 'react'
import RapportStatusBadge from '../rapports/RapportStatusBadge'
import { getFileExtension, getMediaUrl, isPdfFile, isTextPreviewable } from '../../utils/mediaUrl'

function DocumentDetailDialog({ open, item, onClose }) {
  const [textPreview, setTextPreview] = useState('')
  const fileUrl = getMediaUrl(item?.fichier)

  useEffect(() => {
    if (!open || !fileUrl || !isTextPreviewable(fileUrl)) {
      setTextPreview('')
      return
    }
    fetch(fileUrl)
      .then((r) => r.text())
      .then(setTextPreview)
      .catch(() => setTextPreview(''))
  }, [open, fileUrl])

  if (!item) return null

  const ext = getFileExtension(fileUrl || item.fichier)
  const showPdf = isPdfFile(fileUrl || item.fichier)
  const showText = isTextPreviewable(fileUrl || item.fichier) && textPreview

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ pr: 6 }}>
        <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
          <Typography variant="h6" fontWeight={800}>
            {item.titre}
          </Typography>
          <RapportStatusBadge statut={item.statut} />
        </Stack>
        <IconButton onClick={onClose} sx={{ position: 'absolute', right: 12, top: 12 }}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Grid container spacing={2}>
          <Grid size={6}>
            <Typography variant="caption" color="text.secondary">Type</Typography>
            <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>{item.type_document || '—'}</Typography>
          </Grid>
          <Grid size={6}>
            <Typography variant="caption" color="text.secondary">Auteur</Typography>
            <Typography variant="body2">{item.auteur_username || '—'}</Typography>
          </Grid>
          <Grid size={6}>
            <Typography variant="caption" color="text.secondary">Validateur</Typography>
            <Typography variant="body2">{item.validateur_username || '—'}</Typography>
          </Grid>
          <Grid size={6}>
            <Typography variant="caption" color="text.secondary">Format</Typography>
            <Typography variant="body2">.{ext || '—'}</Typography>
          </Grid>
        </Grid>

        <Divider sx={{ my: 2 }} />

        <Typography variant="caption" color="text.secondary">Description</Typography>
        <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', mt: 0.5, mb: 2 }}>
          {item.description || '—'}
        </Typography>

        <Typography variant="caption" color="text.secondary">Mots-clés</Typography>
        <Typography variant="body2" sx={{ mb: 2 }}>{item.mots_cles || '—'}</Typography>

        {fileUrl && (
          <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
            <Button
              size="small"
              variant="contained"
              startIcon={<DownloadOutlinedIcon />}
              href={fileUrl}
              download
              target="_blank"
              rel="noopener noreferrer"
            >
              Télécharger
            </Button>
            <Button
              size="small"
              variant="outlined"
              startIcon={<OpenInNewOutlinedIcon />}
              href={fileUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ouvrir
            </Button>
          </Stack>
        )}

        {showPdf && fileUrl && (
          <Box
            sx={{
              border: 1,
              borderColor: 'divider',
              borderRadius: 2,
              overflow: 'hidden',
              height: 420,
            }}
          >
            <Box component="iframe" src={fileUrl} title={item.titre} sx={{ width: '100%', height: '100%', border: 0 }} />
          </Box>
        )}

        {showText && (
          <Box
            component="pre"
            sx={{
              p: 2,
              bgcolor: 'grey.50',
              borderRadius: 2,
              fontSize: 13,
              maxHeight: 320,
              overflow: 'auto',
              whiteSpace: 'pre-wrap',
            }}
          >
            {textPreview}
          </Box>
        )}

        {!showPdf && !showText && fileUrl && (
          <Typography variant="body2" color="text.secondary">
            Aperçu non disponible pour ce format — utilisez Télécharger ou Ouvrir.
          </Typography>
        )}
      </DialogContent>
    </Dialog>
  )
}

export default DocumentDetailDialog
