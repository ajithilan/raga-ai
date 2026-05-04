import { Card } from '../../components/ui/Card'

type DayPoint = { day: string; count: number }
type DepartmentPoint = { name: string; percent: number; color: string }
type MonthPoint = { month: string; value: number }

const visitsByDay = [
  { day: 'Mon', count: 38 },
  { day: 'Tue', count: 52 },
  { day: 'Wed', count: 45 },
  { day: 'Thu', count: 61 },
  { day: 'Fri', count: 55 },
  { day: 'Sat', count: 22 },
  { day: 'Sun', count: 18 },
] as const

const departmentShare = [
  { name: 'Primary care', percent: 42, color: 'bg-teal-500' },
  { name: 'Pediatrics', percent: 23, color: 'bg-sky-500' },
  { name: 'Cardiology', percent: 18, color: 'bg-indigo-500' },
  { name: 'Other', percent: 17, color: 'bg-slate-400' },
] as const

const monthlyTrend = [
  { month: 'Jan', value: 120 },
  { month: 'Feb', value: 132 },
  { month: 'Mar', value: 128 },
  { month: 'Apr', value: 145 },
  { month: 'May', value: 151 },
  { month: 'Jun', value: 168 },
] as const

function BarChart({
  data,
  ariaLabel,
}: {
  data: readonly DayPoint[]
  ariaLabel: string
}) {
  const max = Math.max(...data.map((d) => d.count))

  return (
    <div
      className="flex h-48 items-end gap-2 sm:gap-3"
      role="img"
      aria-label={ariaLabel}
    >
      {data.map((row) => {
        const h = max > 0 ? Math.round((row.count / max) * 100) : 0
        return (
          <div
            key={row.day}
            className="flex min-w-0 flex-1 flex-col items-center gap-2"
          >
            <span className="text-xs font-medium tabular-nums text-slate-600">
              {row.count}
            </span>
            <div
              className="flex w-full flex-1 items-end justify-center"
              aria-hidden
            >
              <div
                className="w-full max-w-10 rounded-t-md bg-teal-500/90 transition-all"
                style={{ height: `${Math.max(h, 8)}%` }}
              />
            </div>
            <span className="text-[10px] font-medium uppercase tracking-wide text-slate-500 sm:text-xs">
              {row.day}
            </span>
          </div>
        )
      })}
    </div>
  )
}

function HorizontalBars({
  rows,
  ariaLabel,
}: {
  rows: readonly DepartmentPoint[]
  ariaLabel: string
}) {
  return (
    <ul className="space-y-4" role="list" aria-label={ariaLabel}>
      {rows.map((row) => (
        <li key={row.name}>
          <div className="mb-1 flex justify-between text-sm">
            <span className="font-medium text-slate-800">{row.name}</span>
            <span className="tabular-nums text-slate-500">{row.percent}%</span>
          </div>
          <div
            className="h-2.5 overflow-hidden rounded-full bg-slate-100"
            aria-hidden
          >
            <div
              className={`h-full rounded-full ${row.color}`}
              style={{ width: `${row.percent}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  )
}

function LineChart({
  points,
  ariaLabel,
}: {
  points: readonly MonthPoint[]
  ariaLabel: string
}) {
  const max = Math.max(...points.map((p) => p.value))
  const min = Math.min(...points.map((p) => p.value))
  const range = max - min || 1
  const w = 100
  const h = 40
  const pad = 2
  const xDenom = Math.max(points.length - 1, 1)
  const coords = points.map((p, i) => {
    const x = pad + (i / xDenom) * (w - pad * 2)
    const y = pad + (1 - (p.value - min) / range) * (h - pad * 2)
    return `${x},${y}`
  })
  const polyline = coords.join(' ')

  return (
    <div className="space-y-3">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="h-36 w-full text-teal-600"
        role="img"
        aria-label={ariaLabel}
      >
        <title>{ariaLabel}</title>
        <polyline
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={polyline}
        />
        {points.map((p, i) => {
          const x = pad + (i / xDenom) * (w - pad * 2)
          const y = pad + (1 - (p.value - min) / range) * (h - pad * 2)
          return (
            <circle key={p.month} cx={x} cy={y} r="1.6" fill="currentColor" />
          )
        })}
      </svg>
      <div className="flex justify-between gap-1 text-[10px] font-medium text-slate-500 sm:text-xs">
        {points.map((p) => (
          <span key={p.month} className="min-w-0 flex-1 text-center">
            {p.month}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function AnalyticsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div>
        <p className="text-sm font-medium text-teal-700">Analytics</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
          Operational snapshot
        </h2>
        <p className="mt-2 max-w-2xl text-slate-600">
          Mock charts for UI only — no live analytics or backend integration per
          the design spec.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card
          title="Visits by weekday"
          description="Mock encounter counts for the current week."
        >
          <BarChart
            data={visitsByDay}
            ariaLabel="Bar chart of visits by weekday, mock data"
          />
        </Card>

        <Card
          title="Share by department"
          description="Illustrative mix of visits — not real reporting."
        >
          <HorizontalBars
            rows={departmentShare}
            ariaLabel="Horizontal bar chart of department share percentages"
          />
        </Card>
      </div>

      <Card
        title="Six-month trend"
        description="Encounters index (mock) — emphasis on layout, not accuracy."
      >
        <LineChart
          points={monthlyTrend}
          ariaLabel="Line chart of mock monthly encounter trend"
        />
      </Card>
    </div>
  )
}
