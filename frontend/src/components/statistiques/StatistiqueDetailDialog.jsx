import { Box, Dialog, DialogContent, DialogTitle, Divider, Grid, IconButton, Stack, Typography } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import RapportStatusBadge from '../rapports/RapportStatusBadge'
import PieceJointePreview from '../common/PieceJointePreview'

function StatistiqueDetailDialog({ open, item, onClose }) {
  if (!item) return null
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ pr: 6 }}>
        <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
          <Typography variant="h6" fontWeight={800}>{item.libelle || item.indicateur}</Typography>
          <RapportStatusBadge statut={item.statut} />
        </Stack>
        <IconButton onClick={onClose} sx={{ position: 'absolute', right: 12, top: 12 }}><CloseIcon /></IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Grid container spacing={2}>
          <Grid size={6}><Typography variant="caption" color="text.secondary">Indicateur</Typography><Typography variant="body2">{item.indicateur}</Typography></Grid>
          <Grid size={6}><Typography variant="caption" color="text.secondary">Période</Typography><Typography variant="body2">{item.periode}</Typography></Grid>
          <Grid size={6}><Typography variant="caption" color="text.secondary">Valeur</Typography><Typography variant="h6" color="primary">{item.valeur} {item.unite}</Typography></Grid>
          <Grid size={6}><Typography variant="caption" color="text.secondary">Auteur</Typography><Typography variant="body2">{item.auteur_username || '—'}</Typography></Grid>
        </Grid>
        <Divider sx={{ my: 2 }} />
        <Typography variant="caption" color="text.secondary">Commentaire</Typography>
        <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', mt: 0.5 }}>{item.commentaire || '—'}</Typography>
        {item.piece_jointe && <PieceJointePreview url={item.piece_jointe} />}
      </DialogContent>
    </Dialog>
  )
}

export default StatistiqueDetailDialog
