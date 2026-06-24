import { Box, Stack, Typography, useMediaQuery, useTheme } from '@mui/material'
import BusinessCenterOutlinedIcon from '@mui/icons-material/BusinessCenterOutlined'
import SecurityOutlinedIcon from '@mui/icons-material/SecurityOutlined'
import { motion } from 'framer-motion'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import LoginForm from '../components/auth/LoginForm'
import AnimatedPage from '../components/common/AnimatedPage'
import Logo, { BrandAccent } from '../components/common/Logo'
import { useAuth } from '../hooks/useAuth'
import { ogefremColors } from '../theme/palette'

const FEATURES = [
  { icon: BusinessCenterOutlinedIcon, text: '12 directions opérationnelles' },
  { icon: SecurityOutlinedIcon, text: 'Accès sécurisé par rôle' },
]

function LoginBrandingPanel() {
  return (
    <Box
      sx={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        p: { md: 5, lg: 7 },
        minHeight: '100%',
        background: `linear-gradient(145deg, ${ogefremColors.blueDark} 0%, ${ogefremColors.blue} 60%, #4a7bc4 100%)`,
        color: '#fff',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: -50,
          right: -50,
          width: 220,
          height: 220,
          borderRadius: '50%',
          bgcolor: ogefremColors.yellow,
          opacity: 0.14,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: -70,
          left: '20%',
          width: 180,
          height: 180,
          borderRadius: '50%',
          bgcolor: '#fff',
          opacity: 0.07,
        }}
      />

      <Stack spacing={4} sx={{ position: 'relative', zIndex: 1, maxWidth: 420 }}>
        <Logo height={88} />
        <Box>
          <Typography variant="h3" fontWeight={800} lineHeight={1.15} gutterBottom>
            Système d&apos;information OGEFREM
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.88, lineHeight: 1.7 }}>
            Plateforme de gestion institutionnelle — rapports, comptes-rendus et pilotage des
            directions.
          </Typography>
        </Box>

        <Stack spacing={2}>
          {FEATURES.map(({ icon: Icon, text }) => (
            <Stack
              key={text}
              direction="row"
              spacing={1.5}
              alignItems="center"
              component={motion.div}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  display: 'grid',
                  placeItems: 'center',
                  bgcolor: 'rgba(255,255,255,0.12)',
                }}
              >
                <Icon fontSize="small" />
              </Box>
              <Typography variant="body2" fontWeight={500}>
                {text}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Stack>
    </Box>
  )
}

function LoginPage() {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const theme = useTheme()
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'))
  const from = location.state?.from?.pathname || '/dashboard'

  if (isAuthenticated) {
    return <Navigate to={from} replace />
  }

  const handleSuccess = () => {
    navigate(from, { replace: true })
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
        bgcolor: ogefremColors.white,
      }}
    >
      {isDesktop && <LoginBrandingPanel />}

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 2, sm: 4 },
          background: isDesktop
            ? ogefremColors.white
            : `
              radial-gradient(ellipse at 20% 10%, rgba(63,105,178,0.1) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 90%, rgba(241,233,75,0.12) 0%, transparent 50%),
              ${ogefremColors.gray50}
            `,
        }}
      >
        <AnimatedPage sx={{ width: 'min(420px, 100%)' }}>
          <Stack spacing={3}>
            {!isDesktop && (
              <Stack alignItems="center" spacing={1}>
                <Logo height={64} />
                <BrandAccent />
              </Stack>
            )}

            <Stack spacing={0.5} textAlign={isDesktop ? 'left' : 'center'}>
              <Typography variant="h4" fontWeight={800} color="primary">
                Connexion
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Identifiez-vous pour accéder à votre espace
              </Typography>
            </Stack>

            <LoginForm onSuccess={handleSuccess} />

            <Typography variant="caption" color="text.secondary" textAlign="center">
              Mot de passe démo : <strong>Ogefrem2026!</strong>
            </Typography>
          </Stack>
        </AnimatedPage>
      </Box>
    </Box>
  )
}

export default LoginPage
