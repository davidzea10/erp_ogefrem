import { Box, Typography } from '@mui/material'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ogefremColors } from '../../theme/palette'
import {
  formatStatValue,
  getStatColor,
  isPercentUnit,
  shortenLabel,
} from '../../utils/statistiqueCharts'

function ChartTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const row = payload[0].payload
  return (
    <Box
      sx={{
        bgcolor: 'background.paper',
        border: 1,
        borderColor: 'divider',
        borderRadius: 2,
        px: 1.5,
        py: 1,
        boxShadow: 2,
      }}
    >
      <Typography variant="caption" fontWeight={700} display="block">
        {row.fullLabel}
      </Typography>
      <Typography variant="body2" color="primary.main" fontWeight={700}>
        {formatStatValue(row.valeur, row.unite)}
      </Typography>
    </Box>
  )
}

function PercentRadialGrid({ items, height }) {
  const data = items.map((s, i) => ({
    name: shortenLabel(s.libelle, 14),
    fullLabel: s.libelle,
    valeur: s.valeur,
    unite: s.unite,
    fill: getStatColor(i),
  }))

  const cols = items.length <= 2 ? 2 : items.length <= 4 ? 2 : 3
  const cellH = Math.max(120, Math.floor(height / Math.ceil(items.length / cols)))

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gap: 1,
      }}
    >
      {data.map((entry) => (
        <Box key={entry.fullLabel} sx={{ textAlign: 'center' }}>
          <ResponsiveContainer width="100%" height={cellH}>
            <RadialBarChart
              cx="50%"
              cy="55%"
              innerRadius="58%"
              outerRadius="92%"
              barSize={10}
              data={[entry]}
              startAngle={220}
              endAngle={-40}
            >
              <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
              <RadialBar
                background={{ fill: ogefremColors.gray200 }}
                dataKey="valeur"
                cornerRadius={6}
              />
              <text x="50%" y="52%" textAnchor="middle" dominantBaseline="middle" fontSize={15} fontWeight={700} fill={ogefremColors.blueDark}>
                {entry.valeur}%
              </text>
            </RadialBarChart>
          </ResponsiveContainer>
          <Typography variant="caption" color="text.secondary" display="block" px={0.5}>
            {entry.name}
          </Typography>
        </Box>
      ))}
    </Box>
  )
}

function HorizontalValueChart({ items, unite, height }) {
  const isPercent = isPercentUnit(unite)
  const data = items.map((s, i) => ({
    name: shortenLabel(s.libelle, 16),
    fullLabel: s.libelle,
    valeur: s.valeur,
    unite: s.unite,
    fill: getStatColor(i),
  }))

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} layout="vertical" margin={{ left: 4, right: 12, top: 4, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={ogefremColors.gray200} horizontal={false} />
        <XAxis
          type="number"
          domain={isPercent ? [0, 100] : ['auto', 'auto']}
          tick={{ fontSize: 11 }}
        />
        <YAxis type="category" dataKey="name" width={108} tick={{ fontSize: 11 }} />
        <Tooltip content={<ChartTooltip />} />
        {isPercent && <ReferenceLine x={80} stroke={ogefremColors.yellowDark} strokeDasharray="4 4" />}
        <Bar dataKey="valeur" radius={[0, 6, 6, 0]} maxBarSize={22}>
          {data.map((entry) => (
            <Cell key={entry.fullLabel} fill={entry.fill} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

function VerticalCountChart({ items, unite, height }) {
  const data = items.map((s, i) => ({
    name: shortenLabel(s.libelle, 12),
    fullLabel: s.libelle,
    valeur: s.valeur,
    unite: s.unite,
    fill: getStatColor(i),
  }))

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ left: 0, right: 8, top: 8, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={ogefremColors.gray200} vertical={false} />
        <XAxis dataKey="name" tick={{ fontSize: 10 }} interval={0} angle={data.length > 4 ? -18 : 0} textAnchor={data.length > 4 ? 'end' : 'middle'} height={data.length > 4 ? 52 : 32} />
        <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
        <Tooltip content={<ChartTooltip />} />
        <Bar dataKey="valeur" radius={[6, 6, 0, 0]} maxBarSize={48}>
          {data.map((entry) => (
            <Cell key={entry.fullLabel} fill={entry.fill} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

function StatistiquesGroupChart({ unite, items, height = 200, variant = 'auto' }) {
  if (!items?.length) {
    return (
      <Box sx={{ py: 3, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">Aucune donnée</Typography>
      </Box>
    )
  }

  const isPercent = isPercentUnit(unite)
  const title = isPercent ? 'Indicateurs en pourcentage' : `Indicateurs (${unite})`
  const useRadial = isPercent && items.length <= 4 && variant !== 'bars'
  const useVertical = !isPercent && items.length <= 6 && variant !== 'bars'

  return (
    <Box>
      <Typography variant="subtitle2" fontWeight={700} gutterBottom>
        {title}
      </Typography>
      {useRadial ? (
        <PercentRadialGrid items={items} height={height} />
      ) : useVertical ? (
        <VerticalCountChart items={items} unite={unite} height={height} />
      ) : (
        <HorizontalValueChart items={items} unite={unite} height={Math.max(height, items.length * 34)} />
      )}
    </Box>
  )
}

export default StatistiquesGroupChart
