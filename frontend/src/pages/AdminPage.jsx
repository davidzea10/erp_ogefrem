import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined'
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined'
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
  Tab,
  Tabs,
  Typography,
} from '@mui/material'
import { useState } from 'react'
import AnimatedPage from '../components/common/AnimatedPage'
import HistoriqueTable from '../components/historique/HistoriqueTable'
import { useAdminAuditLogs } from '../hooks/useHistorique'
import { ACTION_FILTERS, ENTITY_FILTERS } from '../services/historiqueService'
import { exportCsv } from '../utils/workflowHelpers'

function AdminPage() {
  const [tab, setTab] = useState(0)
  const [actionFilter, setActionFilter] = useState('')
  const [entityFilter, setEntityFilter] = useState('')

  const { data, isLoading, isError, error } = useAdminAuditLogs({
    action: actionFilter || undefined,
    entity_type: entityFilter || undefined,
    limit: 300,
  })

  const rows = data ?? []

  const handleExport = () => {
    exportCsv('journal_audit_global.csv', rows, [
      { key: 'timestamp', label: 'Date' },
      { key: 'user_username', label: 'Utilisateur' },
      { key: 'action_label', label: 'Action' },
      { key: 'entity_type_label', label: 'Entité' },
      { key: 'entity_id', label: 'Référence' },
      { key: 'ip_address', label: 'IP' },
    ])
  }

  return (
    <AnimatedPage>
      <Stack spacing={3}>
        <Stack direction="row" spacing={1} alignItems="center">
          <SettingsOutlinedIcon color="primary" />
          <Box>
            <Typography variant="h5" fontWeight={800}>Administration ERP</Typography>
            <Typography variant="body2" color="text.secondary">
              Journal d'audit global et supervision technique.
            </Typography>
          </Box>
        </Stack>

        <Tabs value={tab} onChange={(_, v) => setTab(v)}>
          <Tab label="Journal d'audit" />
        </Tabs>

        {tab === 0 && (
          <>
            {isError && <Alert severity="warning">{error.message}</Alert>}

            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <Stack
                direction="row"
                spacing={2}
                sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}
                flexWrap="wrap"
                useFlexGap
                alignItems="center"
              >
                <FormControl size="small" sx={{ minWidth: 180 }}>
                  <InputLabel>Action</InputLabel>
                  <Select label="Action" value={actionFilter} onChange={(e) => setActionFilter(e.target.value)}>
                    {ACTION_FILTERS.map((f) => (
                      <MenuItem key={f.value || 'all'} value={f.value}>{f.label}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl size="small" sx={{ minWidth: 180 }}>
                  <InputLabel>Entité</InputLabel>
                  <Select label="Entité" value={entityFilter} onChange={(e) => setEntityFilter(e.target.value)}>
                    {ENTITY_FILTERS.map((f) => (
                      <MenuItem key={f.value || 'all'} value={f.value}>{f.label}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <Chip label={`${rows.length} entrée(s)`} variant="outlined" />
                <Button variant="outlined" startIcon={<FileDownloadOutlinedIcon />} onClick={handleExport} disabled={!rows.length}>
                  Export CSV
                </Button>
              </Stack>
              <HistoriqueTable rows={rows} loading={isLoading} emptyMessage="Aucun log d'audit enregistré" />
            </Card>
          </>
        )}
      </Stack>
    </AnimatedPage>
  )
}

export default AdminPage
