import { useLocation, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../app/store'
import { Button } from '../ui/Button'

const titles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/analytics': 'Analytics',
  '/patients': 'Patients',
}

type TopbarProps = {
  onMenuClick: () => void
}

export function Topbar({ onMenuClick }: TopbarProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)

  const title = titles[location.pathname] ?? 'Overview'

  async function handleLogout() {
    try {
      await logout()
      navigate('/login', { replace: true })
    } catch {
      // Error surfaced in store if needed
    }
  }

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-md md:h-16 md:px-6">
      <button
        type="button"
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 md:hidden"
        aria-label="Open menu"
        onClick={onMenuClick}
      >
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          aria-hidden
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
          />
        </svg>
      </button>

      <div className="min-w-0 flex-1">
        <h1 className="truncate text-lg font-semibold text-slate-900 md:text-xl">
          {title}
        </h1>
        <p className="hidden text-sm text-slate-500 sm:block">
          Welcome back — here is your workspace overview.
        </p>
      </div>

      <div className="hidden items-center gap-3 sm:flex">
        <span className="max-w-[200px] truncate text-sm text-slate-600">
          {user?.email ?? '—'}
        </span>
        <Button type="button" variant="secondary" onClick={handleLogout}>
          Sign out
        </Button>
      </div>

      <Button
        type="button"
        variant="ghost"
        className="sm:hidden"
        onClick={handleLogout}
        aria-label="Sign out"
      >
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          aria-hidden
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75"
          />
        </svg>
      </Button>
    </header>
  )
}
