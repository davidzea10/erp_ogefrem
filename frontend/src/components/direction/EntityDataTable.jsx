import {
  Box,
  Card,
  CardContent,
  Chip,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import { PRIORITE_COLORS, STATUT_LABELS } from '../../utils/directionLabels'

function statusChipColor(statut) {
  if (statut === 'validated' || statut === 'termine') return 'success'
  if (statut === 'submitted' || statut === 'en_cours') return 'warning'
  if (statut === 'draft' || statut === 'planifie') return 'default'
  if (statut === 'suspendu') return 'error'
  return 'info'
}

function EntityDataTable({ title, rows, columns, emptyMessage = 'Aucun élément', onRowClick }) {
  return (
    <Card variant="outlined" sx={{ borderRadius: 3 }}>
      <CardContent>
        <Typography variant="h6" fontWeight={700} gutterBottom>
          {title}
          <Typography component="span" variant="body2" color="text.secondary" sx={{ ml: 1 }}>
            ({rows.length})
          </Typography>
        </Typography>

        {rows.length === 0 ? (
          <Typography variant="body2" color="text.secondary" sx={{ py: 3, textAlign: 'center' }}>
            {emptyMessage}
          </Typography>
        ) : (
          <TableContainer sx={{ maxHeight: 420 }}>
            <Table size="small" stickyHeader>
              <TableHead>
                <TableRow>
                  {columns.map((col) => (
                    <TableCell key={col.key} sx={{ fontWeight: 700 }}>
                      {col.label}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((row) => (
                  <TableRow
                    key={row.id}
                    hover
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                    sx={{
                      cursor: onRowClick ? 'pointer' : 'default',
                      '&:hover': onRowClick ? { bgcolor: 'action.hover' } : undefined,
                    }}
                  >
                    {columns.map((col) => (
                      <TableCell key={col.key}>
                        {col.render ? col.render(row) : row[col.key]}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </CardContent>
    </Card>
  )
}

export function StatusChip({ statut }) {
  return (
    <Chip
      label={STATUT_LABELS[statut] || statut}
      size="small"
      color={statusChipColor(statut)}
      variant="outlined"
    />
  )
}

export function PrioriteChip({ priorite }) {
  return (
    <Chip
      label={priorite}
      size="small"
      color={PRIORITE_COLORS[priorite] || 'default'}
      variant="outlined"
      sx={{ textTransform: 'capitalize' }}
    />
  )
}

export function TruncatedText({ text, max = 80 }) {
  if (!text) return '—'
  return (
    <Typography variant="body2" title={text}>
      {text.length > max ? `${text.slice(0, max)}…` : text}
    </Typography>
  )
}

export default EntityDataTable
