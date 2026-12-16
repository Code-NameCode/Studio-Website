import { cx } from '../lib/cx'
import { Reveal } from './Reveal'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}: {
  eyebrow?: string
  title: string
  description?: string
  align?: 'center' | 'left'
  className?: string
}) {
  return (
    <Reveal className={cx('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-faint">
          {eyebrow}
        </p>
      )}
      <h2 className="text-balance text-[28px] font-bold leading-[1.1] tracking-[-0.04em] sm:text-[40px]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-pretty text-[15px] leading-relaxed text-muted sm:text-[16px]">
          {description}
        </p>
      )}
    </Reveal>
  )
}
