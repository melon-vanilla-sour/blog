import Head from 'next/head'
import Link from 'next/link'
import matter from 'gray-matter'

import { capitalizeString, filterDraftPosts, getImageUrls, reorderByDate } from '../lib/utils'
import { getCachedContent } from '../lib/remoteMd'
import { getTaxonomy } from '../lib/taxonomy'
import { BackLink, PageTitle } from '../components/deco'

export const getStaticProps = async () => {
  let markdownContent = await getCachedContent()
  markdownContent = reorderByDate(filterDraftPosts(markdownContent))
  const taxonomy = getTaxonomy(markdownContent)
  // Newest post in each category supplies its thumbnail and "Latest" line
  const categories = taxonomy.categories.map(({ name, count }) => {
    const latest = markdownContent.find((post) => matter(post.value).data.category === name)
    const { content, data } = matter(latest.value)
    const images = getImageUrls(content)
    return { name, count, color: taxonomy.colorMap[name], latestTitle: data.title ?? '', thumbnail: images ? images[0] : null }
  })
  return { props: { categories, total: taxonomy.total } }
}

function Categories({ categories, total }) {
  return (
    <>
      <Head>
        <title>Categories · Melon Sour</title>
      </Head>
      <BackLink href="/posts/1">All posts</BackLink>
      <div className="mb-8 mt-1">
        <PageTitle aside={`${categories.length} categories · ${total} posts`}>Categories</PageTitle>
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6">
        {categories.map((category) => (
          <Link href={`/categories/${category.name}`} key={category.name}>
            <a className="tab-focus-outline group block overflow-hidden rounded-[14px] border border-ink-2 bg-surface transition-colors hover:border-ink-3">
              <div className="aspect-[16/7] overflow-hidden bg-ink-1">
                <img src={category.thumbnail ?? '/ogp.png'} alt="" loading="lazy" className="size-full object-cover" />
              </div>
              <div className="flex items-baseline justify-between gap-3 px-5 pb-1 pt-4">
                <span className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="cat-dot size-3" style={{ background: category.color }} />
                  <span className="font-display text-[22px] font-bold tracking-tight text-ink-6 group-hover:text-accent">
                    {capitalizeString(category.name)}
                  </span>
                </span>
                <span className="text-sm text-ink-4">
                  {category.count} {category.count === 1 ? 'post' : 'posts'}
                </span>
              </div>
              <p className="px-5 pb-4 text-sm text-ink-4">Latest: {category.latestTitle}</p>
            </a>
          </Link>
        ))}
      </div>
    </>
  )
}

export default Categories
