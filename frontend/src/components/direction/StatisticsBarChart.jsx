import { Box, Typography } from '@mui/material'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ogefremColors } from '../../theme/palette'

function StatisticsBarChart({ data }) {
  if (!data?.length) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="body2" color="text.secondary">
          Aucune statistique enregistrée
        </Typography>
      </Box>
    )
  }

  const chartData = data.map((s) => ({
    name: s.libelle?.length > 18 ? `${s.libelle.slice(0, 16)}…` : s.libelle || s.indicateur,
    valeur: s.valeur,
    unite: s.unite,
    fullLabel: s.libelle || s.indicateur,
  }))

  return (
    <Box>
      <Typography variant="subtitle2" fontWeight={700} gutterBottom>
        Indicateurs statistiques
      </Typography>
      <ResponsiveContainer width="100%" height={Math.max(220, chartData.length * 36)}>
        <BarChart data={chartData} layout="vertical" margin={{ left: 8, right: 16 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={ogefremColors.gray200} />
          <XAxis type="number" tick={{ fontSize: 12 }} />
          <YAxis type="category" dataKey="name" width={120} tick={{ fontSize: 11 }} />
          <Tooltip
            formatter={(value, _name, props) => [
              `${value} ${props.payload.unite || ''}`.trim(),
              props.payload.fullLabel,
            ]}
          />
          <Bar dataKey="valeur" fill={ogefremColors.blue} radius={[0, 6, 6, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Box>
  )
}

export default StatisticsBarChart
