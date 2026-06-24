import { Box, Dialog, DialogContent, DialogTitle, Divider, IconButton, Stack, Typography } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import RapportStatusBadge from '../rapports/RapportStatusBadge'

function CompteRenduDetailDialog({ open, item, onClose }) {
  if (!item) return null
  const Field = ({ label, text }) => (
    <Box mb={2}>
      <Typography variant="caption" color="text.secondary" fontWeight={600}>{label}</Typography>
      <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', mt: 0.5 }}>{text || '—'}</Typography>
    </Box>
  )
  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth scroll="paper">
      <DialogTitle sx={{ pr: 6 }}>
        <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
          <Typography variant="h6" fontWeight={800}>{item.titre}</Typography>
          <RapportStatusBadge statut={item.statut} />
        </Stack>
        <IconButton onClick={onClose} sx={{ position: 'absolute', right: 12, top: 12 }}><CloseIcon /></IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Typography variant="body2" color="text.secondary" gutterBottom>Date : {item.date_reunion} · Auteur : {item.auteur_username || '—'}</Typography>
        <Divider sx={{ my: 2 }} />
        <Field label="Participants" text={item.participants} />
        <Field label="Ordre du jour" text={item.ordre_du_jour} />
        <Field label="Décisions" text={item.decisions} />
        <Field label="Résumé" text={item.resume} />
      </DialogContent>
    </Dialog>
  )
}

export default CompteRenduDetailDialog
