import { Box, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import { ogefremColors } from '../../theme/palette'

function Logo({ height = 48, showText = false }) {
  return (
    <Box
      component={motion.div}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}
    >
      <Box
        component="img"
        src="/logo.png"
        alt="OGEFREM"
        sx={{ height, width: 'auto', objectFit: 'contain' }}
      />
      {showText && (
        <Typography variant="h6" fontWeight={700} color="inherit" lineHeight={1.2}>
          ERP OGEFREM
        </Typography>
      )}
    </Box>
  )
}

export function BrandAccent() {
  return (
    <Box
      component={motion.div}
      initial={{ width: 0 }}
      animate={{ width: 64 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      sx={{
        height: 4,
        borderRadius: 2,
        background: `linear-gradient(90deg, ${ogefremColors.blue}, ${ogefremColors.yellow})`,
      }}
    />
  )
}

export default Logo
