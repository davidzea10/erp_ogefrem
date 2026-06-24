import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined'
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined'
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined'
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined'
import { Box, Button, Chip, Stack, Typography } from '@mui/material'
import DomainIcon from '@mui/icons-material/Domain'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { getDirectionRank } from '../../utils/directionOrder'
import { ogefremColors } from '../../theme/palette'

function DirectionHero({ direction, showBack = false, isInstitutionalView = false }) {
  const navigate = useNavigate()
  const rank = getDirectionRank(direction.code)

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      sx={{
        borderRadius: 4,
        p: { xs: 3, md: 4 },
        background: `linear-gradient(125deg, ${ogefremColors.blueDark} 0%, ${ogefremColors.blue} 52%, #5a85c9 100%)`,
        color: '#fff',
        boxShadow: '0 20px 56px rgba(45, 79, 138, 0.32)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: -40,
          right: -20,
          width: 180,
          height: 180,
          borderRadius: '50%',
          bgcolor: ogefremColors.yellow,
          opacity: 0.11,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: -60,
          left: '30%',
          width: 120,
          height: 120,
          borderRadius: '50%',
          bgcolor: '#fff',
          opacity: 0.05,
        }}
      />

      <Stack spacing={2.5} sx={{ position: 'relative', zIndex: 1 }}>
        {showBack && (
          <Button
            startIcon={<ArrowBackOutlinedIcon />}
            onClick={() => navigate('/directions')}
            sx={{
              alignSelf: 'flex-start',
              color: '#fff',
              bgcolor: 'rgba(255,255,255,0.12)',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' },
            }}
            size="small"
          >
            Retour aux directions
          </Button>
        )}

        <Stack direction="row" spacing={2} alignItems="flex-start">
          <Box
            component={motion.div}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            sx={{
              width: 60,
              height: 60,
              borderRadius: 3,
              display: 'grid',
              placeItems: 'center',
              bgcolor: 'rgba(255,255,255,0.16)',
              backdropFilter: 'blur(6px)',
            }}
          >
            <DomainIcon fontSize="large" />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Stack direction="row" spacing={1} flexWrap="wrap" alignItems="center" mb={1}>
              {rank && (
                <Chip
                  label={`#${rank}`}
                  size="small"
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff', fontWeight: 700 }}
                />
              )}
              <Chip
                label={direction.code}
                size="small"
                sx={{ bgcolor: ogefremColors.yellow, color: ogefremColors.black, fontWeight: 800 }}
              />
              {isInstitutionalView && (
                <Chip
                  icon={<VerifiedOutlinedIcon sx={{ fontSize: 16 }} />}
                  label="Vue institutionnelle"
                  size="small"
                  sx={{ bgcolor: 'rgba(255,255,255,0.14)', color: '#fff', '& .MuiChip-icon': { color: '#fff' } }}
                />
              )}
            </Stack>
            <Typography variant="h4" fontWeight={800} lineHeight={1.2}>
              {direction.nom_complet}
            </Typography>
          </Box>
        </Stack>

        {direction.mission && (
          <Typography variant="body1" sx={{ opacity: 0.92, maxWidth: 760, lineHeight: 1.75 }}>
            {direction.mission}
          </Typography>
        )}

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          flexWrap="wrap"
          sx={{
            p: 2,
            borderRadius: 2.5,
            bgcolor: 'rgba(0,0,0,0.12)',
            backdropFilter: 'blur(4px)',
          }}
        >
          {direction.directeur_nom && (
            <Typography variant="body2">
              <strong>Directeur :</strong> {direction.directeur_nom}
            </Typography>
          )}
          {direction.sous_directeur_nom && (
            <Typography variant="body2">
              <strong>Sous-directeur :</strong> {direction.sous_directeur_nom}
            </Typography>
          )}
        </Stack>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          {direction.email_contact && (
            <Stack direction="row" spacing={0.75} alignItems="center">
              <EmailOutlinedIcon fontSize="small" sx={{ opacity: 0.85 }} />
              <Typography variant="caption">{direction.email_contact}</Typography>
            </Stack>
          )}
          {direction.telephone && (
            <Stack direction="row" spacing={0.75} alignItems="center">
              <PhoneOutlinedIcon fontSize="small" sx={{ opacity: 0.85 }} />
              <Typography variant="caption">{direction.telephone}</Typography>
            </Stack>
          )}
        </Stack>
      </Stack>
    </Box>
  )
}

export default DirectionHero
