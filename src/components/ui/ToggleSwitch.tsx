type ViewMode = 'grid' | 'list'

type ToggleSwitchProps = {
  value: ViewMode
  onChange: (mode: ViewMode) => void
  /** Accessible label for the control group */
  'aria-label'?: string
}

/** Segmented toggle for grid vs list (patients module). */
export function ToggleSwitch({
  value,
  onChange,
  'aria-label': ariaLabel = 'Patient view mode',
}: ToggleSwitchProps) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex w-fit sm:w-auto rounded-lg border border-slate-200 bg-slate-100/80 p-0.5 shadow-inner"
    >
      <button
        type="button"
        aria-pressed={value === 'grid'}
        onClick={() => onChange('grid')}
        className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
          value === 'grid'
            ? 'bg-white text-slate-900 shadow-sm'
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        Grid
      </button>
      <button
        type="button"
        aria-pressed={value === 'list'}
        onClick={() => onChange('list')}
        className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
          value === 'list'
            ? 'bg-white text-slate-900 shadow-sm'
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        List
      </button>
    </div>
  )
}
