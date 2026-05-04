import { NavLink } from 'react-router-dom'

const nav = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/analytics', label: 'Analytics' },
  { to: '/patients', label: 'Patients' },
] as const

type SidebarProps = {
  open: boolean
  onClose: () => void
}

export function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm transition-opacity md:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!open}
        onClick={onClose}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-200 ease-out md:static md:translate-x-0 ${
          open ? 'translate-x-0 shadow-xl' : '-translate-x-full shadow-none md:shadow-none'
        }`}
      >
        <div className="flex h-14 items-center gap-2 border-b border-slate-100 px-5 md:h-16">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-sm font-bold text-white">
            H
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900">
              HealthDesk
            </p>
            <p className="truncate text-xs text-slate-500">Clinical workspace</p>
          </div>
        </div>

        <nav className="flex flex-1 flex-col gap-1 p-3" aria-label="Main">
          {nav.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-slate-100 text-slate-900'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <p className="border-t border-slate-100 px-5 py-4 text-xs text-slate-400">
          Healthcare SaaS
        </p>
      </aside>
    </>
  )
}
