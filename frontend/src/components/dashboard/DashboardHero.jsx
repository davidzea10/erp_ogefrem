import { Box, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import { ogefremColors } from '../../theme/palette'
import { useAuth } from '../../hooks/useAuth'

function DashboardHero() {
  const { user, roleLabel } = useAuth()
  const today = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 4,
        p: { xs: 3, md: 4 },
        background: `linear-gradient(125deg, ${ogefremColors.blueDark} 0%, ${ogefremColors.blue} 55%, #4a7bc4 100%)`,
        color: '#fff',
        boxShadow: '0 16px 48px rgba(45, 79, 138, 0.35)',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: -40,
          right: -40,
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: ogefremColors.yellow,
          opacity: 0.12,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: -60,
          left: '30%',
          width: 160,
          height: 160,
          borderRadius: '50%',
          background: '#fff',
          opacity: 0.06,
        }}
      />

      <Box sx={{ position: 'relative', zIndex: 1 }}>
        <Typography variant="overline" sx={{ opacity: 0.85, letterSpacing: 2 }}>
          {today}
        </Typography>
        <Typography variant="h4" fontWeight={800} sx={{ mt: 0.5, mb: 1 }}>
          Bienvenue{user?.username ? `, ${user.username}` : ''}
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.9, maxWidth: 520 }}>
          {roleLabel}
          {user?.directionCode ? ` — Direction ${user.directionCode}` : ' — Vue institutionnelle OGEFREM'}
        </Typography>
      </Box>
    </Box>
  )
}

export default DashboardHero
