import { Link } from 'react-router-dom'
import Spinner from './Spinner'

const variants = {
  primary: 'bg-ink text-canvas hover:bg-accent hover:text-on-accent',
  accent: 'bg-accent text-on-accent hover:bg-accent-hover',
  secondary: 'border border-line bg-surface text-ink hover:border-ink',
  ghost: 'text-ink hover:bg-subtle',
  inverse: 'bg-canvas text-ink hover:bg-accent hover:text-on-accent',
}

const sizes = {
  sm: 'h-9 px-4 text-xs',
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-sm',
}

export default function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  loading = false,
  loadingText,
  className = '',
  children,
  disabled,
  ...props
}) {
  const classes = [
    'pressable relative inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-60',
    variants[variant],
    sizes[size],
    className,
  ].join(' ')

  const content = loading ? (
    <>
      <Spinner />
      <span>{loadingText ?? children}</span>
    </>
  ) : (
    children
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button
      type="button"
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {content}
    </button>
  )
}
