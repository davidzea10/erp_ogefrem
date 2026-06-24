import { Box, Dialog, DialogContent, DialogTitle, Divider, IconButton, Stack, Typography } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import PieceJointePreview from '../common/PieceJointePreview'
import { PrioriteChip, StatusChip } from '../direction/EntityDataTable'

function ActiviteDetailDialog({ open, item, onClose }) {
  if (!item) return null
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ pr: 6 }}>
        <Typography variant="h6" fontWeight={800}>{item.titre}</Typography>
        <IconButton onClick={onClose} sx={{ position: 'absolute', right: 12, top: 12 }}><CloseIcon /></IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Stack direction="row" spacing={1} mb={2}>
          <PrioriteChip priorite={item.priorite} />
          <StatusChip statut={item.statut} />
        </Stack>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Responsable : {item.responsable || '—'} · Début : {item.date_debut || '—'} · Fin prévue : {item.date_fin_prevue || '—'}
        </Typography>
        <Divider sx={{ my: 2 }} />
        <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.7 }}>{item.description || '—'}</Typography>
        {item.piece_jointe && <PieceJointePreview url={item.piece_jointe} />}
      </DialogContent>
    </Dialog>
  )
}

export default ActiviteDetailDialog
