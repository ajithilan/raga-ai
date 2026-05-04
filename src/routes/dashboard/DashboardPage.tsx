import { Card } from '../../components/ui/Card'

const kpis = [
  {
    label: 'Active patients',
    value: '1,284',
    change: '+4.2%',
    changeLabel: 'vs last month',
    accent: 'text-teal-600',
  },
  {
    label: 'Appointments today',
    value: '36',
    change: '12 completed',
    changeLabel: 'rest scheduled',
    accent: 'text-slate-900',
  },
  {
    label: 'Pending tasks',
    value: '14',
    change: '3 urgent',
    changeLabel: 'follow-ups',
    accent: 'text-amber-600',
  },
  {
    label: 'Avg. visit satisfaction',
    value: '4.8',
    change: '/ 5.0',
    changeLabel: 'mock score',
    accent: 'text-teal-600',
  },
] as const

const recentActivity = [
  {
    id: '1',
    time: '10:42',
    title: 'Chart updated',
    detail: 'Dr. Chen — Patient #4821',
  },
  {
    id: '2',
    time: '09:15',
    title: 'Appointment confirmed',
    detail: 'Front desk — Room B',
  },
  {
    id: '3',
    time: 'Yesterday',
    title: 'Lab results filed',
    detail: 'Auto-import — 6 records',
  },
  {
    id: '4',
    time: 'Yesterday',
    title: 'Care plan signed',
    detail: 'Nursing — Ward 3',
  },
] as const

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div>
        <p className="text-sm font-medium text-teal-700">Overview</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
          Today at a glance
        </h2>
        <p className="mt-2 max-w-2xl text-slate-600">
          Static mock data for the dashboard module — KPI cards and recent
          activity as specified in the product design.
        </p>
      </div>

      <section aria-label="Key metrics">
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {kpis.map((k) => (
            <li key={k.label}>
              <Card className="h-full" padding="none">
                <div className="p-5 md:p-6">
                  <p className="text-sm font-medium text-slate-500">{k.label}</p>
                  <p
                    className={`mt-2 text-3xl font-semibold tabular-nums ${k.accent}`}
                  >
                    {k.value}
                  </p>
                  <p className="mt-3 text-sm text-slate-700">
                    <span className="font-medium">{k.change}</span>{' '}
                    <span className="text-slate-500">{k.changeLabel}</span>
                  </p>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Recent activity">
        <Card
          title="Recent activity"
          description="Latest events across your workspace (mock)."
        >
          <ul className="divide-y divide-slate-100">
            {recentActivity.map((item) => (
              <li
                key={item.id}
                className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <div className="min-w-0">
                  <p className="font-medium text-slate-900">{item.title}</p>
                  <p className="text-sm text-slate-600">{item.detail}</p>
                </div>
                <span className="shrink-0 text-sm tabular-nums text-slate-500">
                  {item.time}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </section>
    </div>
  )
}
