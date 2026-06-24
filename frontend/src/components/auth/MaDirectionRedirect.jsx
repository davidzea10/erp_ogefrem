import { Navigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

function MaDirectionRedirect() {
  const { user } = useAuth()
  if (!user?.directionCode) {
    return <Navigate to="/dashboard" replace />
  }
  return <Navigate to={`/directions/${user.directionCode}`} replace />
}

export default MaDirectionRedirect
