import BusinessCenterOutlinedIcon from '@mui/icons-material/BusinessCenterOutlined'
import { Box, Chip, Stack, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import { ogefremColors } from '../../theme/palette'

function DirectionsPageHero({ count = 12 }) {
  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      sx={{
        borderRadius: 4,
        p: { xs: 3, md: 4 },
        background: `linear-gradient(128deg, ${ogefremColors.blueDark} 0%, ${ogefremColors.blue} 50%, #5a85c9 100%)`,
        color: '#fff',
        boxShadow: '0 20px 56px rgba(45, 79, 138, 0.32)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          width: 220,
          height: 220,
          borderRadius: '50%',
          bgcolor: ogefremColors.yellow,
          opacity: 0.1,
          top: -80,
          right: -60,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: 140,
          height: 140,
          borderRadius: '50%',
          bgcolor: '#fff',
          opacity: 0.06,
          bottom: -50,
          left: -30,
        }}
      />

      <Stack spacing={2} sx={{ position: 'relative', zIndex: 1 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Box
            sx={{
              width: 52,
              height: 52,
              borderRadius: 2.5,
              display: 'grid',
              placeItems: 'center',
              bgcolor: 'rgba(255,255,255,0.16)',
              backdropFilter: 'blur(6px)',
            }}
          >
            <BusinessCenterOutlinedIcon />
          </Box>
          <Box>
            <Chip
              label="Vue institutionnelle"
              size="small"
              sx={{ bgcolor: ogefremColors.yellow, color: ogefremColors.black, fontWeight: 700, mb: 0.75 }}
            />
            <Typography variant="h4" fontWeight={800} lineHeight={1.15}>
              Les {count} Directions OGEFREM
            </Typography>
          </Box>
        </Stack>
        <Typography variant="body1" sx={{ opacity: 0.92, maxWidth: 640, lineHeight: 1.7 }}>
          Consultez l'activité de chaque direction : rapports validés, statistiques, documents et
          comptes-rendus. Sélectionnez une direction pour ouvrir son espace détaillé.
        </Typography>
      </Stack>
    </Box>
  )
}

export default DirectionsPageHero
