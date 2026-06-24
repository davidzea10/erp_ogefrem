import { Navigate } from 'react-router-dom'
import { canAccessRoute } from '../../config/navigation'
import { useAuth } from '../../hooks/useAuth'

function RoleRoute({ children, path }) {
  const { user } = useAuth()

  if (!user || !canAccessRoute(user.role, path)) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}

export default RoleRoute
