import { Box, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import { useCountUp } from '../../hooks/useCountUp'

const VARIANTS = {
  primary: {
    gradient: 'linear-gradient(135deg, #3F69B2 0%, #2D4F8A 100%)',
    glow: 'rgba(63, 105, 178, 0.35)',
    iconBg: 'rgba(255,255,255,0.2)',
  },
  success: {
    gradient: 'linear-gradient(135deg, #2E9E5B 0%, #1B7A43 100%)',
    glow: 'rgba(46, 158, 91, 0.35)',
    iconBg: 'rgba(255,255,255,0.2)',
  },
  warning: {
    gradient: 'linear-gradient(135deg, #F5A623 0%, #E67E22 100%)',
    glow: 'rgba(245, 166, 35, 0.35)',
    iconBg: 'rgba(255,255,255,0.22)',
  },
  accent: {
    gradient: 'linear-gradient(135deg, #4A6FA5 0%, #F1E94B 120%)',
    glow: 'rgba(241, 233, 75, 0.3)',
    iconBg: 'rgba(255,255,255,0.25)',
  },
}

function StatCard({ label, value, suffix = '', icon: Icon, variant = 'primary', delay = 0, animate = true }) {
  const displayValue = useCountUp(value, 1000, animate)
  const style = VARIANTS[variant] || VARIANTS.primary

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.5, type: 'spring', stiffness: 120 }}
      whileHover={{
        y: -6,
        boxShadow: `0 20px 40px ${style.glow}`,
        transition: { duration: 0.25 },
      }}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 3,
        p: 2.5,
        minHeight: 140,
        background: style.gradient,
        color: '#fff',
        boxShadow: `0 8px 24px ${style.glow}`,
        cursor: 'default',
      }}
    >
      {/* Icône filigrane */}
      {Icon && (
        <Box
          sx={{
            position: 'absolute',
            right: -8,
            bottom: -12,
            opacity: 0.15,
            transform: 'rotate(-12deg)',
          }}
        >
          <Icon sx={{ fontSize: 100 }} />
        </Box>
      )}

      <Box sx={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Typography
            variant="body2"
            sx={{ fontWeight: 500, opacity: 0.92, letterSpacing: '0.02em', maxWidth: '75%' }}
          >
            {label}
          </Typography>
          {Icon && (
            <Box
              sx={{
                p: 1,
                borderRadius: 2,
                bgcolor: style.iconBg,
                display: 'flex',
                backdropFilter: 'blur(4px)',
              }}
            >
              <Icon sx={{ fontSize: 22 }} />
            </Box>
          )}
        </Box>

        <Box sx={{ mt: 'auto' }}>
          <Typography
            component={motion.span}
            variant="h3"
            sx={{
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: '-0.02em',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {displayValue}
            {suffix && (
              <Typography component="span" variant="h5" sx={{ ml: 0.5, fontWeight: 700, opacity: 0.9 }}>
                {suffix}
              </Typography>
            )}
          </Typography>
        </Box>
      </Box>

      {/* Reflet lumineux */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '40%',
          background: 'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />
    </Box>
  )
}

export default StatCard
