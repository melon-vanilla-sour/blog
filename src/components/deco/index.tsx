import Link from 'next/link'
import { capitalizeString } from '../../lib/utils'

/* A category pill in that category's color. Pass `href` to make it a link. */
export const CategoryChip = ({ category, color, href, className = '' }: { category: string; color?: string; href?: string; className?: string }) => {
  const style = { '--cat': color ?? 'var(--color-ink-4)' } as React.CSSProperties
  const chip = (
    <span className={`cat-chip ${className}`} style={style}>
      {capitalizeString(category)}
    </span>
  )
  if (!href) return chip
  return (
    <Link href={href}>
      <a className="tab-focus-outline rounded-full hover:opacity-80">{chip}</a>
    </Link>
  )
}

export const TagPill = ({ name, count, href }: { name: string; count?: number; href: string }) => (
  <Link href={href}>
    <a className="tag-pill tab-focus-outline">
      #{name}
      {count != null && <span className="text-ink-4">{count}</span>}
    </a>
  </Link>
)

export const PageTitle = ({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) => (
  <div className="flex flex-wrap items-baseline justify-between gap-3">
    <h1 className="display-heading text-4xl sm:text-[44px] leading-[1.05]">{children}</h1>
    {aside && <span className="text-sm text-ink-4">{aside}</span>}
  </div>
)

export const BackLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href}>
    <a className="back-link tab-focus-outline">← {children}</a>
  </Link>
)
