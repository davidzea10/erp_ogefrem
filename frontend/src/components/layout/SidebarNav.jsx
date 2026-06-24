import { Box, List, ListItemButton, ListItemIcon, ListItemText, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'
import { getNavItems, getSidebarSection } from '../../config/navigation'
import { useAuth } from '../../hooks/useAuth'
import { ogefremColors } from '../../theme/palette'

function isNavItemActive(pathname, item) {
  if (item.path === '/dashboard') return pathname === '/dashboard'
  if (item.id === 'directions') {
    return pathname === '/directions' || /^\/directions\/[A-Za-z0-9]+$/.test(pathname)
  }
  if (item.id === 'ma-direction') {
    return pathname === '/ma-direction' || /^\/directions\/[A-Za-z0-9]+$/.test(pathname)
  }
  if (item.id === 'rapports') {
    return pathname === '/rapports' || pathname.startsWith('/rapports/')
  }
  if (['statistiques', 'comptes-rendus', 'activites'].includes(item.id)) {
    return pathname === item.path
  }
  return pathname === item.path || pathname.startsWith(`${item.path}/`)
}

function SidebarNav({ onNavigate }) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const navItems = getNavItems(user)
  const section = getSidebarSection(user)

  const handleClick = (item) => {
    if (item.disabled) return
    navigate(item.path)
    onNavigate?.()
  }

  return (
    <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <Typography
        variant="overline"
        sx={{
          px: 2.5,
          pt: 2,
          pb: 1,
          display: 'block',
          color: 'rgba(255,255,255,0.55)',
          letterSpacing: 1.2,
          fontSize: '0.65rem',
        }}
      >
        {section}
      </Typography>

      <List sx={{ flex: 1, px: 1.5, py: 0.5, overflowY: 'auto' }}>
        {navItems.map((item, index) => {
          const selected = isNavItemActive(location.pathname, item)
          const Icon = item.icon

          return (
            <ListItemButton
              key={item.id}
              component={motion.div}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.06 }}
              selected={selected}
              disabled={item.disabled}
              onClick={() => handleClick(item)}
              sx={{
                borderRadius: 2.5,
                mb: 0.75,
                color: 'rgba(255,255,255,0.85)',
                '& .MuiListItemIcon-root': { color: 'rgba(255,255,255,0.7)' },
                '&.Mui-selected': {
                  bgcolor: 'rgba(255,255,255,0.15)',
                  color: '#fff',
                  backdropFilter: 'blur(8px)',
                  borderLeft: `3px solid ${ogefremColors.yellow}`,
                  '& .MuiListItemIcon-root': { color: ogefremColors.yellow },
                },
                '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' },
                '&.Mui-disabled': { opacity: 0.45 },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                <Icon fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                secondary={item.disabled ? item.caption : undefined}
                primaryTypographyProps={{ fontWeight: 600, fontSize: '0.92rem' }}
                secondaryTypographyProps={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.7rem' }}
              />
            </ListItemButton>
          )
        })}
      </List>
    </Box>
  )
}

export default SidebarNav
