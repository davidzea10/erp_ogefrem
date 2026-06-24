import { Box, Typography } from '@mui/material'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { ogefremColors } from '../../theme/palette'

function WorkflowDonutChart({ title, data, colorMap }) {
  if (!data?.length) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="body2" color="text.secondary">
          Aucune donnée
        </Typography>
      </Box>
    )
  }

  return (
    <Box>
      <Typography variant="subtitle2" fontWeight={700} gutterBottom>
        {title}
      </Typography>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            dataKey="count"
            nameKey="label"
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={3}
          >
            {data.map((entry) => (
              <Cell key={entry.statut} fill={colorMap[entry.statut] || ogefremColors.blue} />
            ))}
          </Pie>
          <Tooltip formatter={(value, name) => [value, name]} />
        </PieChart>
      </ResponsiveContainer>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center', mt: 1 }}>
        {data.map((entry) => (
          <Box key={entry.statut} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Box
              sx={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                bgcolor: colorMap[entry.statut] || ogefremColors.blue,
              }}
            />
            <Typography variant="caption" color="text.secondary">
              {entry.label} ({entry.count})
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  )
}

export default WorkflowDonutChart
