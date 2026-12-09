type IconProps = { className?: string }

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  viewBox: '0 0 24 24',
}

export function ArrowRight({ className = 'size-4' }: IconProps) {
  return (
    <svg aria-hidden="true" className={className} {...base}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function Check({ className = 'size-4' }: IconProps) {
  return (
    <svg aria-hidden="true" className={className} {...base}>
      <path d="m5 12 4 4L19 6" />
    </svg>
  )
}

export function Search({ className = 'size-5' }: IconProps) {
  return (
    <svg aria-hidden="true" className={className} {...base}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  )
}

export function Star({ className = 'size-4' }: IconProps) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="m12 2.8 2.8 5.7 6.3.9-4.5 4.4 1 6.2-5.6-3-5.6 3 1-6.2-4.5-4.4 6.3-.9L12 2.8Z" />
    </svg>
  )
}

export function Pin({ className = 'size-5' }: IconProps) {
  return (
    <svg aria-hidden="true" className={className} {...base}>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
}

export function Calendar({ className = 'size-5' }: IconProps) {
  return (
    <svg aria-hidden="true" className={className} {...base}>
      <path d="M5 3v3M19 3v3M3 9h18M5 5h14a2 2 0 0 1 2 2v13H3V7a2 2 0 0 1 2-2Z" />
    </svg>
  )
}

export function User({ className = 'size-5' }: IconProps) {
  return (
    <svg aria-hidden="true" className={className} {...base}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c.8-4 3.5-6 8-6s7.2 2 8 6" />
    </svg>
  )
}

export function Bell({ className = 'size-5' }: IconProps) {
  return (
    <svg aria-hidden="true" className={className} {...base}>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" />
    </svg>
  )
}
