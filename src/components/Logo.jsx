export function LogoMark({ className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="16" className="fill-accent" />
      <path
        d="M18 46V24l14 15 14-15v22"
        className="stroke-canvas"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 21c-3-5-9-6-10-2s5 4 10 2Zm0 0c3-5 9-6 10-2s-5 4-10 2Z"
        className="stroke-canvas"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Logo({ className = '', compact = false }) {
  return (
    <span className={`group inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark
        className={`${compact ? 'h-8 w-8' : 'h-10 w-10'} transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-105`}
      />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-ink ${compact ? 'text-[1.4rem]' : 'text-2xl'}`}>
          Gift Shop
        </span>
        {!compact ? (
          <span className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-ink-faint">
            Dhaka
          </span>
        ) : null}
      </span>
    </span>
  )
}
