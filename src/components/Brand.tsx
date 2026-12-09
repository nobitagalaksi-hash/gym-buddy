import Link from 'next/link'

export function Brand({
  compact = false,
  inverse = false,
}: {
  compact?: boolean
  inverse?: boolean
}) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 font-extrabold tracking-[-0.04em] ${inverse ? 'text-white' : 'text-[#20221f]'}`}
      aria-label="Gym Buddy home"
    >
      <span className="grid size-10 place-items-center rounded-xl bg-[#63795a] text-white shadow-sm">
        <svg
          aria-hidden="true"
          viewBox="0 0 40 40"
          className="size-7"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3"
        >
          <path d="m5 17 15-11 15 11" />
          <path d="M10 16v16M30 16v16M6 23h28M14 20v7M26 20v7" />
        </svg>
      </span>
      <span className={compact ? 'text-lg' : 'text-xl sm:text-2xl'}>GYM BUDDY</span>
    </Link>
  )
}
