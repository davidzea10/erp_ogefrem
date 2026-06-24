import { Breadcrumbs as MuiBreadcrumbs, Link, Typography } from '@mui/material'
import NavigateNextIcon from '@mui/icons-material/NavigateNext'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import { BREADCRUMB_LABELS, getDirectionBreadcrumbLabel } from '../../config/navigation'
import { APP_NAME } from '../../config/app'

function Breadcrumbs() {
  const location = useLocation()
  const segments = location.pathname.split('/').filter(Boolean)

  if (segments.length === 0 || (segments.length === 1 && segments[0] === 'dashboard')) {
    return (
      <MuiBreadcrumbs
        separator={<NavigateNextIcon fontSize="small" />}
        aria-label="fil d'Ariane"
        sx={{ mb: 2 }}
      >
        <Typography color="text.primary" fontWeight={600} fontSize="0.875rem">
          {APP_NAME}
        </Typography>
        <Typography color="text.secondary" fontSize="0.875rem">
          Tableau de bord
        </Typography>
      </MuiBreadcrumbs>
    )
  }

  const crumbs = segments.map((segment, index) => {
    const path = `/${segments.slice(0, index + 1).join('/')}`
    const label = getDirectionBreadcrumbLabel(segment)
    const isLast = index === segments.length - 1

    if (isLast) {
      return (
        <Typography key={path} color="text.primary" fontWeight={600} fontSize="0.875rem">
          {label}
        </Typography>
      )
    }

    return (
      <Link
        key={path}
        component={RouterLink}
        to={path}
        underline="hover"
        color="inherit"
        fontSize="0.875rem"
      >
        {label}
      </Link>
    )
  })

  return (
    <MuiBreadcrumbs
      separator={<NavigateNextIcon fontSize="small" />}
      aria-label="fil d'Ariane"
      sx={{ mb: 2 }}
    >
      <Link component={RouterLink} to="/dashboard" underline="hover" color="inherit" fontSize="0.875rem">
        {APP_NAME}
      </Link>
      {crumbs}
    </MuiBreadcrumbs>
  )
}

export default Breadcrumbs
