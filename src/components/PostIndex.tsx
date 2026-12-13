import Link from 'next/link'

import Card from './Card'
import { PageTitle, TagPill } from './deco'
import { capitalizeString } from '../lib/utils'
import type { Taxonomy } from '../lib/taxonomy'

const POPULAR_TAG_COUNT = 8

/*
 * Category filter pills: "All posts" plus every category with its count.
 * Each pill links to that category's list, so the selected pill reads as an
 * in-place filter.
 */
const CategoryFilter = ({ taxonomy, selected }: { taxonomy: Taxonomy; selected?: string }) => {
  const pill = (href: string, label: string, count: number, isSelected: boolean, color?: string) => (
    <Link href={href} key={href}>
      <a
        aria-current={isSelected ? 'page' : undefined}
        className={`tab-focus-outline inline-flex min-h-10 items-center gap-2 rounded-full border px-3.5 text-sm font-semibold transition-colors ${
          isSelected
            ? 'border-accent bg-accent text-accent-ink hover:text-accent-ink'
            : color
              ? 'cat-pill border-transparent hover:opacity-80'
              : 'border-ink-3 bg-surface text-ink-6 hover:border-ink-4 hover:text-ink-6'
        }`}
        style={color && !isSelected ? ({ '--cat': color } as React.CSSProperties) : undefined}
      >
        {color && <span aria-hidden="true" className="cat-dot" style={{ background: isSelected ? 'currentColor' : color }} />}
        {label}
        <span className="font-medium opacity-75">{count}</span>
      </a>
    </Link>
  )

  return (
    <nav aria-label="Filter by category" className="mb-3.5 flex flex-wrap gap-2">
      {pill('/posts/1', 'All posts', taxonomy.total, !selected)}
      {taxonomy.categories.map(({ name, count }) =>
        pill(`/categories/${name}`, capitalizeString(name), count, selected === name, taxonomy.colorMap[name]),
      )}
    </nav>
  )
}

const PopularTags = ({ taxonomy }: { taxonomy: Taxonomy }) => (
  <div className="flex flex-wrap items-center gap-1.5 pb-5">
    <span className="mr-1 text-[13px] font-semibold text-ink-4">Popular tags</span>
    {taxonomy.tags.slice(0, POPULAR_TAG_COUNT).map(({ name, count }) => (
      <TagPill key={name} name={name} count={count} href={`/tags/${name}`} />
    ))}
    <Link href="/tags">
      <a className="tab-focus-outline inline-flex min-h-8 items-center px-1.5 text-[13px] font-semibold text-accent hover:text-accent">
        All {taxonomy.tags.length} tags →
      </a>
    </Link>
  </div>
)

/* The front-page layout shared by the posts, category and tag lists. */
const PostIndex = ({
  title,
  intro,
  countLabel,
  taxonomy,
  selectedCategory,
  posts,
  footer,
}: {
  title: React.ReactNode
  intro?: React.ReactNode
  countLabel: string
  taxonomy: Taxonomy
  selectedCategory?: string
  posts: { value: string }[]
  footer?: React.ReactNode
}) => (
  <div className="mx-auto max-w-[816px]">
    <PageTitle aside={countLabel}>{title}</PageTitle>
    {intro && <p className="mb-7 mt-2 font-serif text-[19px] text-ink-5">{intro}</p>}
    <CategoryFilter taxonomy={taxonomy} selected={selectedCategory} />
    <PopularTags taxonomy={taxonomy} />
    <div className="border-t border-rule">
      {posts.map((post) => (
        <Card post={post.value} key={post.value} colorMap={taxonomy.colorMap} />
      ))}
    </div>
    {footer}
  </div>
)

export default PostIndex
