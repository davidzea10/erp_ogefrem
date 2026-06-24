import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  Stack,
  Typography,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import RapportStatusBadge from './RapportStatusBadge'
import PieceJointePreview from '../common/PieceJointePreview'

function formatDate(value) {
  if (!value) return '—'
  return new Date(value).toLocaleString('fr-FR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function DetailField({ label, children }) {
  return (
    <Box>
      <Typography variant="caption" color="text.secondary" fontWeight={600} display="block" gutterBottom>
        {label}
      </Typography>
      {children}
    </Box>
  )
}

function RapportDetailDialog({ open, rapport, onClose }) {
  if (!rapport) return null

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth scroll="paper">
      <DialogTitle sx={{ pr: 6 }}>
        <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap" useFlexGap>
          <Typography variant="h6" fontWeight={800} component="span">
            {rapport.titre}
          </Typography>
          <RapportStatusBadge statut={rapport.statut} />
        </Stack>
        <IconButton onClick={onClose} sx={{ position: 'absolute', right: 12, top: 12 }}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={3}>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <DetailField label="Direction">
                <Typography variant="body2" fontWeight={600}>
                  {rapport.direction_code} — {rapport.direction_nom}
                </Typography>
              </DetailField>
            </Grid>
            <Grid size={{ xs: 6, sm: 3 }}>
              <DetailField label="Période">
                <Typography variant="body2">{rapport.periode}</Typography>
              </DetailField>
            </Grid>
            <Grid size={{ xs: 6, sm: 3 }}>
              <DetailField label="Type">
                <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                  {rapport.type_rapport || '—'}
                </Typography>
              </DetailField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <DetailField label="Auteur">
                <Typography variant="body2">{rapport.auteur_username || '—'}</Typography>
              </DetailField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <DetailField label="Validateur">
                <Typography variant="body2">{rapport.validateur_username || '—'}</Typography>
              </DetailField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <DetailField label="Date de soumission">
                <Typography variant="body2">{formatDate(rapport.date_soumission)}</Typography>
              </DetailField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <DetailField label="Date de validation">
                <Typography variant="body2">{formatDate(rapport.date_validation)}</Typography>
              </DetailField>
            </Grid>
          </Grid>

          <Divider />

          <DetailField label="Résumé">
            <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.7 }}>
              {rapport.resume || '—'}
            </Typography>
          </DetailField>

          <DetailField label="Contenu">
            <Box
              sx={{
                p: 2,
                borderRadius: 2,
                bgcolor: 'grey.50',
                border: '1px solid',
                borderColor: 'divider',
                maxHeight: 320,
                overflow: 'auto',
              }}
            >
              <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.8 }}>
                {rapport.contenu || '—'}
              </Typography>
            </Box>
          </DetailField>

          {rapport.fichier_pdf && (
            <PieceJointePreview url={rapport.fichier_pdf} title="Pièce jointe" />
          )}
        </Stack>
      </DialogContent>
    </Dialog>
  )
}

export default RapportDetailDialog
