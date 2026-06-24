import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from '../components/layout/AppLayout'
import DirectionRoute from '../components/auth/DirectionRoute'
import MaDirectionRedirect from '../components/auth/MaDirectionRedirect'
import PrivateRoute from '../components/auth/PrivateRoute'
import RoleRoute from '../components/auth/RoleRoute'
import ActivitesPage from '../pages/ActivitesPage'
import AdminPage from '../pages/AdminPage'
import ComptesRendusPage from '../pages/ComptesRendusPage'
import DashboardPage from '../pages/DashboardPage'
import DirectionDetailPage from '../pages/DirectionDetailPage'
import DirectionsPage from '../pages/DirectionsPage'
import DocumentsPage from '../pages/DocumentsPage'
import HistoriquePage from '../pages/HistoriquePage'
import RapportsPage from '../pages/RapportsPage'
import StatistiquesPage from '../pages/StatistiquesPage'
import LoginPage from '../pages/LoginPage'

const DIR_MODULE_ROUTES = [
  { path: '/rapports', Page: RapportsPage },
  { path: '/statistiques', Page: StatistiquesPage },
  { path: '/comptes-rendus', Page: ComptesRendusPage },
  { path: '/activites', Page: ActivitesPage },
  { path: '/documents', Page: DocumentsPage },
  { path: '/historique', Page: HistoriquePage },
]

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route element={<PrivateRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route
            path="/directions"
            element={
              <RoleRoute path="/directions">
                <DirectionsPage />
              </RoleRoute>
            }
          />
          <Route
            path="/directions/:code"
            element={
              <DirectionRoute>
                <DirectionDetailPage />
              </DirectionRoute>
            }
          />
          <Route path="/ma-direction" element={<MaDirectionRedirect />} />
          {DIR_MODULE_ROUTES.map(({ path, Page }) => (
            <Route
              key={path}
              path={path}
              element={
                <RoleRoute path={path}>
                  <Page />
                </RoleRoute>
              }
            />
          ))}
          <Route
            path="/admin"
            element={
              <RoleRoute path="/admin">
                <AdminPage />
              </RoleRoute>
            }
          />
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default AppRoutes
