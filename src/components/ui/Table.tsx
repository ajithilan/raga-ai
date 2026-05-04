import type { HTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from 'react'

export function Table({
  children,
  className = '',
  ...props
}: HTMLAttributes<HTMLTableElement>) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200/80 bg-white shadow-sm">
      <table
        className={`w-full min-w-[32rem] border-collapse text-left text-sm ${className}`.trim()}
        {...props}
      >
        {children}
      </table>
    </div>
  )
}

export function Thead({
  className = '',
  children,
  ...props
}: HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <thead
      className={`border-b border-slate-200 bg-slate-50/80 ${className}`.trim()}
      {...props}
    >
      {children}
    </thead>
  )
}

export function Tbody({
  children,
  ...props
}: HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody {...props}>{children}</tbody>
}

export function Tr({
  className = '',
  children,
  ...props
}: HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr
      className={`border-b border-slate-100 last:border-0 ${className}`.trim()}
      {...props}
    >
      {children}
    </tr>
  )
}

export function Th({
  className = '',
  children,
  ...props
}: ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      className={`px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 ${className}`.trim()}
      {...props}
    >
      {children}
    </th>
  )
}

export function Td({
  className = '',
  children,
  ...props
}: TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td
      className={`px-4 py-3 text-slate-700 ${className}`.trim()}
      {...props}
    >
      {children}
    </td>
  )
}
