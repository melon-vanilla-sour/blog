import matter from 'gray-matter'

type Post = { value: string }
export type Count = { name: string; count: number }
export type Taxonomy = { total: number; categories: Count[]; tags: Count[]; colorMap: Record<string, string> }

/*
 * Each category gets a stable Catppuccin color, assigned in alphabetical order
 * so a category keeps its color as posts are added.
 */
const SPECTRUM = [
  '--color-ctp-green', '--color-ctp-red', '--color-ctp-teal',
  '--color-ctp-peach', '--color-ctp-blue', '--color-ctp-yellow',
  '--color-ctp-mauve', '--color-ctp-flamingo', '--color-ctp-sky',
  '--color-ctp-maroon', '--color-ctp-lavender', '--color-ctp-rosewater',
  '--color-ctp-sapphire', '--color-ctp-pink',
]

export const buildCategoryColorMap = (posts: Post[]): Record<string, string> => {
  const categories = Array.from(new Set(posts.map((p) => matter(p.value).data.category ?? '').filter(Boolean))).sort()
  return Object.fromEntries(categories.map((cat, i) => [cat, `var(${SPECTRUM[i % SPECTRUM.length]})`]))
}

// Most used first, ties alphabetical
const byCount = (a: Count, b: Count) => b.count - a.count || a.name.localeCompare(b.name)

export const countCategories = (posts: Post[]): Count[] => {
  const counts: Record<string, number> = {}
  posts.forEach((p) => {
    const { category } = matter(p.value).data
    if (category) counts[category] = (counts[category] ?? 0) + 1
  })
  return Object.entries(counts).map(([name, count]) => ({ name, count })).sort(byCount)
}

export const countTags = (posts: Post[]): Count[] => {
  const counts: Record<string, number> = {}
  posts.forEach((p) => {
    const { tags = [] } = matter(p.value).data
    tags.forEach((tag: string) => (counts[tag] = (counts[tag] ?? 0) + 1))
  })
  return Object.entries(counts).map(([name, count]) => ({ name, count })).sort(byCount)
}

export const getTaxonomy = (posts: Post[]): Taxonomy => ({
  total: posts.length,
  categories: countCategories(posts),
  tags: countTags(posts),
  colorMap: buildCategoryColorMap(posts),
})

export const readingMinutes = (markdown: string) => Math.max(1, Math.round(markdown.split(/\s+/).filter(Boolean).length / 200))
