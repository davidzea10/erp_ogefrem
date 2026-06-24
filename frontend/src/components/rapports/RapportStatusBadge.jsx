import { Chip } from '@mui/material'
import { STATUT_LABELS } from '../../utils/directionLabels'

const COLORS = {
  draft: 'default',
  submitted: 'warning',
  validated: 'success',
  archived: 'info',
}

function RapportStatusBadge({ statut }) {
  return (
    <Chip
      label={STATUT_LABELS[statut] || statut}
      size="small"
      color={COLORS[statut] || 'default'}
      variant={statut === 'validated' ? 'filled' : 'outlined'}
      sx={{ fontWeight: 600, minWidth: 88 }}
    />
  )
}

export default RapportStatusBadge
