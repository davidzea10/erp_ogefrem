import { Navigate, useParams } from 'react-router-dom'
import { canAccessDirection } from '../../config/navigation'
import { useAuth } from '../../hooks/useAuth'

function DirectionRoute({ children }) {
  const { code } = useParams()
  const { user } = useAuth()

  if (!canAccessDirection(user, code)) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}

export default DirectionRoute
