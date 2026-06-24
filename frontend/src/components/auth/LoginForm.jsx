import {
  Box,
  Button,
  Chip,
  CircularProgress,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined'
import LoginIcon from '@mui/icons-material/Login'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { useToast } from '../../context/ToastContext'
import { ogefremColors } from '../../theme/palette'

const DEMO_ACCOUNTS = [
  { username: 'dg', label: 'DG' },
  { username: 'dga', label: 'DGA' },
  { username: 'dir_dantic', label: 'DANTIC' },
  { username: 'dir_drh', label: 'DRH' },
]

function LoginForm({ onSuccess }) {
  const { login } = useAuth()
  const { showToast } = useToast()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await login(username, password)
      onSuccess()
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  const selectDemoAccount = (account) => {
    setUsername(account.username)
    setPassword('Ogefrem2026!')
  }

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
      <Stack spacing={2.5}>
        <TextField
          label="Identifiant"
          fullWidth
          autoFocus
          autoComplete="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="ex. dg, dir_dantic"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <PersonOutlinedIcon color="action" />
                </InputAdornment>
              ),
            },
          }}
        />
        <TextField
          label="Mot de passe"
          type="password"
          fullWidth
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <LockOutlinedIcon color="action" />
                </InputAdornment>
              ),
            },
          }}
        />

        <Button
          type="submit"
          variant="contained"
          size="large"
          fullWidth
          disabled={loading}
          component={motion.button}
          whileTap={{ scale: 0.98 }}
          startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <LoginIcon />}
          sx={{
            py: 1.4,
            fontWeight: 700,
            boxShadow: `0 8px 24px rgba(63, 105, 178, 0.35)`,
          }}
        >
          {loading ? 'Connexion…' : 'Se connecter'}
        </Button>

        <Box>
          <Typography variant="caption" color="text.secondary" display="block" mb={1}>
            Comptes démo rapides
          </Typography>
          <Stack direction="row" flexWrap="wrap" gap={0.75}>
            {DEMO_ACCOUNTS.map((account) => (
              <Chip
                key={account.username}
                label={account.label}
                size="small"
                variant={username === account.username ? 'filled' : 'outlined'}
                color={username === account.username ? 'primary' : 'default'}
                onClick={() => selectDemoAccount(account)}
                sx={{
                  cursor: 'pointer',
                  borderColor: ogefremColors.blueLight,
                  '&:hover': { bgcolor: `${ogefremColors.blue}14` },
                }}
              />
            ))}
          </Stack>
        </Box>
      </Stack>
    </Box>
  )
}

export default LoginForm
