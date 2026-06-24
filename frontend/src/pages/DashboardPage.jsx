import {
  Alert,
  Box,
  CircularProgress,
  Grid,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material'
import AccountBalanceIcon from '@mui/icons-material/AccountBalance'
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined'
import PendingActionsOutlinedIcon from '@mui/icons-material/PendingActionsOutlined'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDashboard } from '../hooks/useDashboard'
import { useAuth } from '../hooks/useAuth'
import AnimatedPage from '../components/common/AnimatedPage'
import DashboardHero from '../components/dashboard/DashboardHero'
import DirectionCard from '../components/dashboard/DirectionCard'
import StatCard from '../components/dashboard/StatCard'
import { ogefremColors } from '../theme/palette'

function DashboardPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { data, isLoading, isError, error } = useDashboard()
  const canBrowseDirections = ['DG', 'DGA', 'ADMIN'].includes(user?.role)

  const tauxValidation = useMemo(() => {
    if (!data?.directions?.length) return 0
    const valides = data.rapports_valides ?? 0
    const soumis = data.directions.reduce((s, d) => s + (d.rapports_soumis ?? 0), 0)
    const brouillons = data.directions.reduce((s, d) => s + (d.rapports_brouillon ?? 0), 0)
    const total = valides + soumis + brouillons
    return total > 0 ? Math.round((valides / total) * 100) : 0
  }, [data])

  return (
    <AnimatedPage>
      <Stack spacing={3.5}>
          <DashboardHero />

          {isError && (
            <Alert severity="warning" variant="outlined">
              Impossible de charger les données : {error.message}.
            </Alert>
          )}

          {/* KPI — cartes gradient animées */}
          <Box>
            <Typography variant="h6" fontWeight={700} gutterBottom sx={{ mb: 2 }}>
              Indicateurs clés
            </Typography>
            <Grid container spacing={2.5}>
              {isLoading && !data
                ? [0, 1, 2, 3].map((i) => (
                    <Grid key={i} size={{ xs: 12, sm: 6, lg: 3 }}>
                      <Skeleton variant="rounded" height={140} sx={{ borderRadius: 3 }} />
                    </Grid>
                  ))
                : data && (
                    <>
                      <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                        <StatCard
                          label="Directions actives"
                          value={data.total_directions}
                          icon={AccountBalanceIcon}
                          variant="primary"
                          delay={0}
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                        <StatCard
                          label="Rapports validés"
                          value={data.rapports_valides}
                          icon={CheckCircleOutlinedIcon}
                          variant="success"
                          delay={0.08}
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                        <StatCard
                          label="En attente de validation"
                          value={data.rapports_en_retard}
                          icon={PendingActionsOutlinedIcon}
                          variant="warning"
                          delay={0.16}
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                        <StatCard
                          label="Taux de validation"
                          value={tauxValidation}
                          suffix="%"
                          icon={TrendingUpIcon}
                          variant="accent"
                          delay={0.24}
                        />
                      </Grid>
                    </>
                  )}
            </Grid>
          </Box>

          {/* Directions */}
          <Box>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  Activité par direction
                </Typography>
                {canBrowseDirections && (
                  <Typography variant="caption" color="text.secondary">
                    Cliquez sur une direction pour ouvrir son espace détaillé
                  </Typography>
                )}
              </Box>
              {data && (
                <Typography variant="body2" color="text.secondary">
                  {data.directions?.length} directions
                </Typography>
              )}
            </Stack>

            {isLoading && !data && (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
                <CircularProgress sx={{ color: ogefremColors.blue }} />
              </Box>
            )}

            {data && (
              <Grid container spacing={2}>
                {data.directions?.map((dir, index) => (
                  <Grid key={dir.code} size={{ xs: 12, sm: 6, lg: 4 }}>
                    <DirectionCard
                      direction={dir}
                      index={index}
                      onClick={
                        canBrowseDirections
                          ? () => navigate(`/directions/${dir.code}`)
                          : undefined
                      }
                    />
                  </Grid>
                ))}
              </Grid>
            )}
          </Box>
        </Stack>
    </AnimatedPage>
  )
}

export default DashboardPage
