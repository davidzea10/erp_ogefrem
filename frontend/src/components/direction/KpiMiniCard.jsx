import { Box, Card, CardContent, Stack, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import { ogefremColors } from '../../theme/palette'

function KpiMiniCard({ label, value, icon: Icon, color = ogefremColors.blue, delay = 0 }) {
  return (
    <Card
      component={motion.div}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      variant="outlined"
      sx={{ borderRadius: 3, height: '100%' }}
    >
      <CardContent sx={{ py: 2, '&:last-child': { pb: 2 } }}>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 2,
              display: 'grid',
              placeItems: 'center',
              bgcolor: `${color}18`,
              color,
            }}
          >
            <Icon fontSize="small" />
          </Box>
          <Box>
            <Typography variant="h5" fontWeight={800} lineHeight={1.1}>
              {value}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {label}
            </Typography>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  )
}

export default KpiMiniCard
