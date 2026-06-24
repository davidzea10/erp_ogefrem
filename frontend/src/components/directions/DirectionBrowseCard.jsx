import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined'
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined'
import { Box, Stack, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import { ogefremColors } from '../../theme/palette'

const ACCENTS = [
  ogefremColors.blue,
  '#2E5A9E',
  '#3F69B2',
  '#4A7BC4',
  '#2E9E5B',
  '#5A85C9',
  ogefremColors.blueDark,
  '#6B8FD4',
  '#1B7A43',
  '#3D5F99',
  '#4A6FA5',
  '#2D4F8A',
]

function DirectionBrowseCard({ direction, rank, index = 0, onClick }) {
  const accent = ACCENTS[(rank - 1) % ACCENTS.length] || ogefremColors.blue

  return (
    <Box
      component={motion.article}
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.05, duration: 0.45, type: 'spring', stiffness: 120 }}
      whileHover={{ y: -8, transition: { duration: 0.22 } }}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onClick?.()
      }}
      sx={{
        position: 'relative',
        height: '100%',
        minHeight: 168,
        p: 2.5,
        borderRadius: 3,
        cursor: 'pointer',
        overflow: 'hidden',
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: `${accent}28`,
        boxShadow: `0 8px 28px ${accent}14`,
        transition: 'box-shadow 0.25s, border-color 0.25s',
        '&:hover': {
          boxShadow: `0 20px 48px ${accent}28`,
          borderColor: `${accent}55`,
          '& .browse-arrow': { opacity: 1, transform: 'translateX(0)' },
          '& .browse-rank': { bgcolor: accent, color: '#fff' },
        },
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: `linear-gradient(90deg, ${accent}, ${ogefremColors.yellow})`,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          right: -24,
          bottom: -24,
          width: 100,
          height: 100,
          borderRadius: '50%',
          bgcolor: `${accent}0a`,
        }}
      />

      <Stack spacing={1.75} sx={{ position: 'relative', zIndex: 1, height: '100%' }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
          <Stack direction="row" spacing={1.25} alignItems="center">
            <Box
              className="browse-rank"
              sx={{
                minWidth: 36,
                height: 36,
                px: 1,
                borderRadius: 2,
                display: 'grid',
                placeItems: 'center',
                fontWeight: 800,
                fontSize: 13,
                bgcolor: `${accent}18`,
                color: accent,
                transition: 'all 0.25s',
              }}
            >
              #{rank}
            </Box>
            <Typography
              variant="h6"
              fontWeight={800}
              sx={{ letterSpacing: '0.04em', color: accent, lineHeight: 1 }}
            >
              {direction.code}
            </Typography>
          </Stack>
          <ArrowForwardOutlinedIcon
            className="browse-arrow"
            sx={{
              color: accent,
              opacity: 0.35,
              transform: 'translateX(-6px)',
              transition: 'all 0.25s',
            }}
          />
        </Stack>

        <Typography
          variant="body1"
          fontWeight={600}
          sx={{
            lineHeight: 1.45,
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            flex: 1,
          }}
        >
          {direction.nom_complet}
        </Typography>

        {direction.directeur_nom && (
          <Stack direction="row" spacing={0.75} alignItems="center" sx={{ pt: 0.5 }}>
            <PersonOutlinedIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">
              Directeur : <strong>{direction.directeur_nom}</strong>
            </Typography>
          </Stack>
        )}
      </Stack>
    </Box>
  )
}

export default DirectionBrowseCard
