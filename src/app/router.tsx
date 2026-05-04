import { lazy, Suspense, useMemo } from 'react'
import {
  createBrowserRouter,
  Navigate,
  Outlet,
  RouterProvider,
  useLocation,
} from 'react-router-dom'
import { AppWrapper } from '../components/layout/AppWrapper'
import { useAuthStore } from './store'

const LoginPage = lazy(() => import('../routes/auth/LoginPage'))
const DashboardPage = lazy(() => import('../routes/dashboard/DashboardPage'))
const AnalyticsPage = lazy(() => import('../routes/analytics/AnalyticsPage'))
const PatientsPage = lazy(() => import('../routes/patients/PatientsPage'))

function PageFallback() {
  return (
    <div className="flex min-h-svh items-center justify-center text-slate-500">
      Loading…
    </div>
  )
}

function ProtectedLayout() {
  const authHydrated = useAuthStore((s) => s.authHydrated)
  const user = useAuthStore((s) => s.user)
  const location = useLocation()

  if (!authHydrated) return <PageFallback />

  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />

  return <Outlet />
}

function PublicLayout() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Outlet />
    </Suspense>
  )
}

export function AppRouter() {
  const router = useMemo(
    () =>
      createBrowserRouter([
        {
          element: <PublicLayout />,
          children: [{ path: '/login', element: <LoginPage /> }],
        },
        {
          element: <ProtectedLayout />,
          children: [
            {
              element: <AppWrapper />,
              children: [
                { path: '/dashboard', element: <DashboardPage /> },
                { path: '/analytics', element: <AnalyticsPage /> },
                { path: '/patients', element: <PatientsPage /> },
              ],
            },
          ],
        },
        { path: '/', element: <Navigate to="/dashboard" replace /> },
        { path: '*', element: <Navigate to="/dashboard" replace /> },
      ]),
    [],
  )

  return <RouterProvider router={router} />
}
