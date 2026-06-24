import { Box, Chip, LinearProgress, Stack, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import { ogefremColors } from '../../theme/palette'

function statusColor(soumis, brouillons) {
  if (soumis > 0) return 'warning'
  if (brouillons > 0) return 'default'
  return 'success'
}

function statusLabel(soumis, brouillons) {
  if (soumis > 0) return 'En validation'
  if (brouillons > 0) return 'Brouillon'
  return 'À jour'
}

function DirectionCard({ direction, index, onClick }) {
  const total = direction.rapports_valides + direction.rapports_soumis + (direction.rapports_brouillon ?? 0)
  const progress = total > 0 ? Math.round((direction.rapports_valides / total) * 100) : 0
  const clickable = Boolean(onClick)

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.04 * index, duration: 0.4 }}
      whileHover={clickable ? { y: -4, transition: { duration: 0.2 } } : undefined}
      onClick={onClick}
      role={clickable ? 'button' : undefined}
      tabIndex={clickable ? 0 : undefined}
      onKeyDown={
        clickable
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') onClick()
            }
          : undefined
      }
      sx={{
        p: 2.5,
        borderRadius: 3,
        bgcolor: 'background.paper',
        border: `1px solid ${ogefremColors.gray200}`,
        boxShadow: '0 4px 20px rgba(63,105,178,0.06)',
        height: '100%',
        transition: 'box-shadow 0.25s, border-color 0.25s',
        cursor: clickable ? 'pointer' : 'default',
        '&:hover': clickable
          ? {
              boxShadow: '0 12px 32px rgba(63,105,178,0.12)',
              borderColor: ogefremColors.blueLight,
            }
          : undefined,
      }}
    >
      <Stack spacing={1.5}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Chip
            label={direction.code}
            size="small"
            sx={{
              fontWeight: 700,
              bgcolor: ogefremColors.blue,
              color: '#fff',
            }}
          />
          <Chip
            label={statusLabel(direction.rapports_soumis, direction.rapports_brouillon)}
            size="small"
            color={statusColor(direction.rapports_soumis, direction.rapports_brouillon)}
            variant="outlined"
          />
        </Stack>

        <Typography
          variant="subtitle1"
          fontWeight={600}
          sx={{
            lineHeight: 1.3,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            minHeight: 42,
          }}
          title={direction.nom}
        >
          {direction.nom}
        </Typography>

        <Box>
          <Stack direction="row" justifyContent="space-between" mb={0.5}>
            <Typography variant="caption" color="text.secondary">
              Rapports validés
            </Typography>
            <Typography variant="caption" fontWeight={700} color="primary.main">
              {progress}%
            </Typography>
          </Stack>
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 6,
              borderRadius: 3,
              bgcolor: ogefremColors.gray200,
              '& .MuiLinearProgress-bar': {
                borderRadius: 3,
                background: `linear-gradient(90deg, ${ogefremColors.blue}, ${ogefremColors.yellow})`,
              },
            }}
          />
        </Box>

        <Stack direction="row" spacing={2} sx={{ pt: 0.5 }}>
          <Box>
            <Typography variant="caption" color="text.secondary" display="block">
              Validés
            </Typography>
            <Typography variant="body2" fontWeight={700}>
              {direction.rapports_valides}
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary" display="block">
              Soumis
            </Typography>
            <Typography variant="body2" fontWeight={700} color="warning.main">
              {direction.rapports_soumis}
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary" display="block">
              Brouillon
            </Typography>
            <Typography variant="body2" fontWeight={700}>
              {direction.rapports_brouillon ?? 0}
            </Typography>
          </Box>
        </Stack>
      </Stack>
    </Box>
  )
}

export default DirectionCard
