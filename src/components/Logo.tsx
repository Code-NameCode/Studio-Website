import { cx } from '../lib/cx'
import { brand } from '../content'

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={cx('shrink-0', className ?? 'size-7')}
    >
      <path
        d="M8 11h14a6 6 0 0 1 0 12H14a4 4 0 0 0 0 8h14"
        stroke="#10b981"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="8" cy="11" r="2.5" fill="#10b981" />
      <circle cx="28" cy="31" r="2.5" fill="#10b981" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#" className={cx('inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-fg', className)}>
      <LogoMark />
      {brand.name}
    </a>
  )
}
