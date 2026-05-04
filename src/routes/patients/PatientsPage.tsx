import { useEffect } from 'react'
import { type Patient, usePatientStore, useUiStore } from '../../app/store'
import { Card } from '../../components/ui/Card'
import { Table, Tbody, Td, Th, Thead, Tr } from '../../components/ui/Table'
import { ToggleSwitch } from '../../components/ui/ToggleSwitch'

const dobFormatter = new Intl.DateTimeFormat(undefined, {
  dateStyle: 'medium',
})

function formatDob(iso: string) {
  const d = new Date(`${iso}T12:00:00`)
  return Number.isNaN(d.getTime()) ? iso : dobFormatter.format(d)
}

function statusStyles(status: Patient['status']) {
  switch (status) {
    case 'Active':
      return 'bg-teal-50 text-teal-800 ring-teal-600/20'
    case 'Follow-up':
      return 'bg-amber-50 text-amber-900 ring-amber-600/20'
    case 'New':
      return 'bg-sky-50 text-sky-900 ring-sky-600/20'
    case 'Inactive':
      return 'bg-slate-100 text-slate-700 ring-slate-500/15'
    default:
      return 'bg-slate-50 text-slate-800 ring-slate-500/15'
  }
}

export default function PatientsPage() {
  const patients = usePatientStore((s) => s.patients)
  const fetchPatients = usePatientStore((s) => s.fetchPatients)
  const viewMode = useUiStore((s) => s.viewMode)
  const setViewMode = useUiStore((s) => s.setViewMode)

  useEffect(() => {
    void fetchPatients()
  }, [fetchPatients])

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-teal-700">Patients</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
            Directory
          </h2>
          <p className="mt-2 max-w-2xl text-slate-600">
            Mock patient records — switch between grid cards and a sortable-style
            table layout. Data comes from the patient store.
          </p>
        </div>
        <ToggleSwitch value={viewMode} onChange={setViewMode} />
      </div>

      {patients.length === 0 ? (
        <p className="rounded-lg border border-dashed border-slate-200 bg-white px-4 py-12 text-center text-slate-500">
          Loading patients…
        </p>
      ) : viewMode === 'grid' ? (
        <ul
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
          role="list"
          aria-label="Patients grid"
        >
          {patients.map((p) => (
            <li key={p.id}>
              <Card className="h-full" padding="none">
                <div className="flex h-full flex-col p-5 md:p-6">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-lg font-semibold text-slate-900">
                        {p.name}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-slate-500">
                        {p.id}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${statusStyles(p.status)}`}
                    >
                      {p.status}
                    </span>
                  </div>
                  <dl className="mt-4 space-y-2 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Date of birth</dt>
                      <dd className="font-medium tabular-nums text-slate-800">
                        {formatDob(p.dateOfBirth)}
                      </dd>
                    </div>
                  </dl>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      ) : (
        <Table aria-label="Patients list">
          <Thead>
            <Tr>
              <Th scope="col">Patient</Th>
              <Th scope="col">ID</Th>
              <Th scope="col">Date of birth</Th>
              <Th scope="col" className="text-right">
                Status
              </Th>
            </Tr>
          </Thead>
          <Tbody>
            {patients.map((p) => (
              <Tr key={p.id}>
                <Td className="font-medium text-slate-900">{p.name}</Td>
                <Td className="font-mono text-xs text-slate-600">{p.id}</Td>
                <Td className="tabular-nums text-slate-700">
                  {formatDob(p.dateOfBirth)}
                </Td>
                <Td className="text-right">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${statusStyles(p.status)}`}
                  >
                    {p.status}
                  </span>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      )}
    </div>
  )
}
