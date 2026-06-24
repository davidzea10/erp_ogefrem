import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined'
import {
  Box,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
} from '@mui/material'
import { useMemo } from 'react'
import { ogefremColors } from '../../theme/palette'
import {
  getCommonPeriode,
  groupStatistiquesByUnite,
  isCurrencyUnit,
  isPercentUnit,
  normalizeStatistiques,
} from '../../utils/statistiqueCharts'
import StatistiqueKpiCard from './StatistiqueKpiCard'
import StatistiquesGroupChart from './StatistiquesGroupChart'

function ChartCard({ children, sx }) {
  return (
    <Card variant="outlined" sx={{ borderRadius: 3, height: '100%', ...sx }}>
      <CardContent sx={{ py: 2, '&:last-child': { pb: 2 } }}>{children}</CardContent>
    </Card>
  )
}

function StatistiquesChartsPanel({
  items,
  title = 'Visualisation des indicateurs',
  showKpis = true,
  compact = false,
  chartVariant = 'auto',
}) {
  const stats = useMemo(() => normalizeStatistiques(items), [items])
  const groups = useMemo(() => groupStatistiquesByUnite(items), [items])
  const periode = useMemo(() => getCommonPeriode(items), [items])
  const chartHeight = compact ? 175 : 210

  const groupEntries = useMemo(() => {
    const entries = Object.entries(groups).sort(([a], [b]) => {
      if (isPercentUnit(a)) return -1
      if (isPercentUnit(b)) return 1
      return a.localeCompare(b)
    })
    if (!showKpis) return entries
    return entries.filter(
      ([unite, groupItems]) =>
        groupItems.length > 1 || isPercentUnit(unite) || isCurrencyUnit(unite),
    )
  }, [groups, showKpis])

  if (!stats.length) {
    return (
      <Card variant="outlined" sx={{ borderRadius: 3 }}>
        <CardContent sx={{ py: 5, textAlign: 'center' }}>
          <BarChartOutlinedIcon sx={{ fontSize: 40, color: 'text.disabled', mb: 1 }} />
          <Typography variant="body2" color="text.secondary">
            Aucune statistique à visualiser pour le moment
          </Typography>
        </CardContent>
      </Card>
    )
  }

  return (
    <Stack spacing={2}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" flexWrap="wrap" gap={1}>
        <Box>
          <Typography variant="subtitle1" fontWeight={800}>
            {title}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {stats.length} indicateur{stats.length > 1 ? 's' : ''} — graphiques regroupés par unité de mesure
          </Typography>
        </Box>
        {periode && (
          <Chip label={`Période ${periode}`} size="small" sx={{ bgcolor: `${ogefremColors.blue}14`, color: ogefremColors.blueDark, fontWeight: 600 }} />
        )}
      </Stack>

      {showKpis && (
        <Grid container spacing={1.5}>
          {stats.map((stat, i) => (
            <Grid key={stat.id ?? `${stat.indicateur}-${stat.periode}`} size={{ xs: 6, sm: 4, md: 3, lg: compact ? 3 : 2 }}>
              <StatistiqueKpiCard stat={stat} index={i} delay={i * 0.04} />
            </Grid>
          ))}
        </Grid>
      )}

      <Grid container spacing={2}>
        {groupEntries.map(([unite, groupItems]) => (
          <Grid
            key={unite}
            size={{
              xs: 12,
              md: groupEntries.length === 1 ? 12 : isPercentUnit(unite) && groupItems.length <= 4 ? 6 : 6,
              lg: groupEntries.length <= 2 ? 6 : 4,
            }}
          >
            <ChartCard>
              <StatistiquesGroupChart
                unite={unite}
                items={groupItems}
                height={chartHeight}
                variant={chartVariant}
              />
            </ChartCard>
          </Grid>
        ))}
      </Grid>
    </Stack>
  )
}

export default StatistiquesChartsPanel
