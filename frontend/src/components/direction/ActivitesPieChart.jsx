import { Box, Typography } from '@mui/material'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { ACTIVITE_COLORS } from '../../utils/directionLabels'
import { ogefremColors } from '../../theme/palette'

function ActivitesPieChart({ data }) {
  if (!data?.length) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="body2" color="text.secondary">
          Aucune activité enregistrée
        </Typography>
      </Box>
    )
  }

  return (
    <Box>
      <Typography variant="subtitle2" fontWeight={700} gutterBottom>
        Répartition des activités
      </Typography>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            dataKey="count"
            nameKey="label"
            cx="50%"
            cy="50%"
            outerRadius={85}
            label={({ label, count }) => `${label} (${count})`}
            labelLine={false}
          >
            {data.map((entry) => (
              <Cell
                key={entry.statut}
                fill={ACTIVITE_COLORS[entry.statut] || ogefremColors.blue}
              />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </Box>
  )
}

export default ActivitesPieChart
