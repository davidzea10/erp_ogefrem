import {
  Box,
  Chip,
  CircularProgress,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import { ogefremColors } from '../../theme/palette'

function formatTimestamp(ts) {
  if (!ts) return '—'
  try {
    return new Date(ts).toLocaleString('fr-FR', {
      dateStyle: 'short',
      timeStyle: 'short',
    })
  } catch {
    return ts
  }
}

function HistoriqueTable({ rows, loading, emptyMessage = 'Aucune entrée dans le journal' }) {
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress sx={{ color: ogefremColors.blue }} />
      </Box>
    )
  }

  if (!rows?.length) {
    return (
      <Box sx={{ py: 6, textAlign: 'center' }}>
        <Typography color="text.secondary">{emptyMessage}</Typography>
      </Box>
    )
  }

  return (
    <TableContainer sx={{ overflowX: 'auto' }}>
      <Table size="small" sx={{ minWidth: 720 }}>
        <TableHead>
          <TableRow>
            {['Date', 'Utilisateur', 'Action', 'Entité', 'Réf.', 'Détails'].map((h) => (
              <TableCell key={h} sx={{ fontWeight: 700 }}>
                {h}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id} hover>
              <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatTimestamp(row.timestamp)}</TableCell>
              <TableCell>{row.user || row.user_username || '—'}</TableCell>
              <TableCell>
                <Chip
                  label={row.action_label || row.action}
                  size="small"
                  variant="outlined"
                  color={
                    row.action === 'validate'
                      ? 'success'
                      : row.action === 'reject' || row.action === 'soft_delete'
                        ? 'error'
                        : row.action === 'submit'
                          ? 'warning'
                          : 'default'
                  }
                />
              </TableCell>
              <TableCell>{row.entity_type_label || row.entity_type}</TableCell>
              <TableCell>#{row.entity_id}</TableCell>
              <TableCell>
                <Stack spacing={0.25}>
                  {row.details?.titre && (
                    <Typography variant="caption" display="block">{row.details.titre}</Typography>
                  )}
                  {row.details?.indicateur && (
                    <Typography variant="caption" display="block">{row.details.indicateur}</Typography>
                  )}
                  {row.details?.commentaire && (
                    <Typography variant="caption" color="error.main" display="block">
                      {row.details.commentaire}
                    </Typography>
                  )}
                  {!row.details?.titre && !row.details?.indicateur && !row.details?.commentaire && (
                    <Typography variant="caption" color="text.secondary">—</Typography>
                  )}
                </Stack>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default HistoriqueTable
