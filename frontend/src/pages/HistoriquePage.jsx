import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined'
import HistoryOutlinedIcon from '@mui/icons-material/HistoryOutlined'
import {
  Alert,
  Box,
  Button,
  Card,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
} from '@mui/material'
import { useState } from 'react'
import AnimatedPage from '../components/common/AnimatedPage'
import HistoriqueTable from '../components/historique/HistoriqueTable'
import { useAuth } from '../hooks/useAuth'
import { useDirectionHistorique } from '../hooks/useHistorique'
import { ACTION_FILTERS } from '../services/historiqueService'
import { exportCsv } from '../utils/workflowHelpers'

function HistoriquePage() {
  const { user } = useAuth()
  const [actionFilter, setActionFilter] = useState('')

  const { data, isLoading, isError, error } = useDirectionHistorique(user?.directionCode, {
    action: actionFilter || undefined,
    limit: 150,
  })

  const rows = data ?? []

  const handleExport = () => {
    exportCsv(`journal_${user?.directionCode}.csv`, rows, [
      { key: 'timestamp', label: 'Date' },
      { key: 'user', label: 'Utilisateur' },
      { key: 'action_label', label: 'Action' },
      { key: 'entity_type_label', label: 'Entité' },
      { key: 'entity_id', label: 'Référence' },
    ])
  }

  return (
    <AnimatedPage>
      <Stack spacing={3}>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} spacing={2}>
          <Box>
            <Stack direction="row" spacing={1} alignItems="center">
              <HistoryOutlinedIcon color="primary" />
              <Typography variant="h5" fontWeight={800}>
                Journal — {user?.directionCode}
              </Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              Historique des actions sur les rapports, documents, statistiques et autres entités de la direction.
            </Typography>
          </Box>
          <Button variant="outlined" startIcon={<FileDownloadOutlinedIcon />} onClick={handleExport} disabled={!rows.length}>
            Export CSV
          </Button>
        </Stack>

        {isError && <Alert severity="warning">{error.message}</Alert>}

        <Card variant="outlined" sx={{ borderRadius: 3 }}>
          <Stack direction="row" spacing={2} sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }} flexWrap="wrap" useFlexGap>
            <FormControl size="small" sx={{ minWidth: 200 }}>
              <InputLabel>Action</InputLabel>
              <Select label="Action" value={actionFilter} onChange={(e) => setActionFilter(e.target.value)}>
                {ACTION_FILTERS.map((f) => (
                  <MenuItem key={f.value || 'all'} value={f.value}>{f.label}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <Chip label={`${rows.length} entrée(s)`} variant="outlined" />
          </Stack>
          <HistoriqueTable rows={rows} loading={isLoading} />
        </Card>
      </Stack>
    </AnimatedPage>
  )
}

export default HistoriquePage
