import type { HTMLAttributes, ReactNode } from 'react'

type CardProps = HTMLAttributes<HTMLDivElement> & {
  title?: string
  description?: string
  children: ReactNode
  padding?: 'default' | 'none'
}

export function Card({
  title,
  description,
  children,
  className = '',
  padding = 'default',
  ...props
}: CardProps) {
  const pad = padding === 'none' ? '' : 'p-5 md:p-6'
  const hasHeader = Boolean(title || description)

  return (
    <div
      className={`rounded-xl border border-slate-200/80 bg-white shadow-sm ${className}`.trim()}
      {...props}
    >
      {hasHeader && (
        <div className={`border-b border-slate-100 ${pad}`}>
          {title && (
            <h2 className="text-base font-semibold text-slate-900">{title}</h2>
          )}
          {description && (
            <p className="mt-1 text-sm text-slate-600">{description}</p>
          )}
        </div>
      )}
      <div className={pad}>{children}</div>
    </div>
  )
}
