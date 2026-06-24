import DashboardIcon from '@mui/icons-material/Dashboard'
import BusinessIcon from '@mui/icons-material/Business'
import AssessmentIcon from '@mui/icons-material/Assessment'
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined'
import DomainIcon from '@mui/icons-material/Domain'
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined'
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined'
import FolderOutlinedIcon from '@mui/icons-material/FolderOutlined'
import HistoryOutlinedIcon from '@mui/icons-material/HistoryOutlined'
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined'

const DASHBOARD = {
  id: 'dashboard',
  label: 'Tableau de bord',
  path: '/dashboard',
  icon: DashboardIcon,
}

const ROLES_DG = ['DG', 'DGA']
const ROLES_DIR = ['DIR', 'SOUS_DIR']

const MODULES_DIR = [
  { id: 'rapports', label: 'Rapports', path: '/rapports', icon: AssessmentIcon },
  { id: 'statistiques', label: 'Statistiques', path: '/statistiques', icon: BarChartOutlinedIcon },
  { id: 'comptes-rendus', label: 'Comptes-rendus', path: '/comptes-rendus', icon: DescriptionOutlinedIcon },
  { id: 'activites', label: 'Activités', path: '/activites', icon: EventAvailableOutlinedIcon },
  { id: 'documents', label: 'Documents', path: '/documents', icon: FolderOutlinedIcon },
  { id: 'historique', label: 'Journal', path: '/historique', icon: HistoryOutlinedIcon },
]

export function getSidebarSection(user) {
  if (!user) return ''
  if (ROLES_DG.includes(user.role)) return 'Vue institutionnelle'
  if (user.role === 'ADMIN') return 'Administration'
  if (ROLES_DIR.includes(user.role) && user.directionCode) {
    return `Espace ${user.directionCode}`
  }
  return 'Navigation'
}

export function getNavItems(user) {
  if (!user) return []

  if (ROLES_DG.includes(user.role)) {
    return [
      DASHBOARD,
      { id: 'directions', label: '12 Directions', path: '/directions', icon: BusinessIcon },
    ]
  }

  if (ROLES_DIR.includes(user.role)) {
    return [
      DASHBOARD,
      {
        id: 'ma-direction',
        label: `Direction ${user.directionCode}`,
        path: '/ma-direction',
        icon: DomainIcon,
      },
      ...MODULES_DIR,
    ]
  }

  if (user.role === 'ADMIN') {
    return [
      DASHBOARD,
      { id: 'directions', label: 'Directions', path: '/directions', icon: BusinessIcon },
      {
        id: 'admin',
        label: 'Administration',
        path: '/admin',
        icon: SettingsOutlinedIcon,
      },
    ]
  }

  return [DASHBOARD]
}

export const BREADCRUMB_LABELS = {
  dashboard: 'Tableau de bord',
  directions: 'Directions',
  'ma-direction': 'Ma direction',
  rapports: 'Rapports',
  statistiques: 'Statistiques',
  'comptes-rendus': 'Comptes-rendus',
  activites: 'Activités',
  documents: 'Documents',
  historique: 'Journal',
  admin: 'Administration',
}

const DIRECTION_CODES = [
  'DRH', 'DAI', 'DSG', 'DFIN', 'DTFM', 'DFMM', 'DANTIC', 'DPM', 'DOCG', 'DEP', 'DFAC', 'DAJ',
]

export function canAccessDirection(user, code) {
  if (!user || !code) return false
  const upper = code.toUpperCase()
  if (ROLES_DG.includes(user.role) || user.role === 'ADMIN') return true
  if (ROLES_DIR.includes(user.role)) return user.directionCode === upper
  return false
}

export function getDirectionBreadcrumbLabel(segment) {
  if (DIRECTION_CODES.includes(segment.toUpperCase())) {
    return `Direction ${segment.toUpperCase()}`
  }
  return BREADCRUMB_LABELS[segment] || segment
}

const DIR_MODULE_PATHS = ['/rapports', '/statistiques', '/comptes-rendus', '/activites', '/documents', '/historique']

export function canAccessRoute(role, path) {
  if (path === '/directions') {
    return [...ROLES_DG, 'ADMIN'].includes(role)
  }
  if (path === '/ma-direction') {
    return ROLES_DIR.includes(role)
  }
  if (DIR_MODULE_PATHS.includes(path)) {
    return ROLES_DIR.includes(role)
  }
  if (path === '/admin') {
    return role === 'ADMIN'
  }
  return true
}
