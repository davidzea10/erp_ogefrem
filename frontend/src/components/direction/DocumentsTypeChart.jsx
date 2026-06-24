import { Box, Typography } from '@mui/material'
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { CHART_PALETTE } from '../../utils/directionLabels'
import { ogefremColors } from '../../theme/palette'

function DocumentsTypeChart({ data }) {
  if (!data?.length) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="body2" color="text.secondary">
          Aucun document enregistré
        </Typography>
      </Box>
    )
  }

  const chartData = data.map((d) => ({
    type: d.type.charAt(0).toUpperCase() + d.type.slice(1),
    count: d.count,
  }))

  return (
    <Box>
      <Typography variant="subtitle2" fontWeight={700} gutterBottom>
        Documents par type
      </Typography>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={chartData} margin={{ bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={ogefremColors.gray200} />
          <XAxis dataKey="type" tick={{ fontSize: 11 }} />
          <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
          <Tooltip />
          <Bar dataKey="count" radius={[6, 6, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell key={entry.type} fill={CHART_PALETTE[index % CHART_PALETTE.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Box>
  )
}

export default DocumentsTypeChart
