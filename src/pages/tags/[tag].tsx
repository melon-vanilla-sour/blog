import Head from 'next/head'
import matter from 'gray-matter'

import { filterDraftPosts, reorderByDate } from '../../lib/utils'
import { getCachedContent } from '../../lib/remoteMd'
import { getTaxonomy } from '../../lib/taxonomy'

import PostIndex from '../../components/PostIndex'
import { BackLink } from '../../components/deco'

export const getStaticPaths = async () => {
  let markdownContent = await getCachedContent()
  markdownContent = filterDraftPosts(markdownContent)
  const tags = getTaxonomy(markdownContent).tags.map((t) => t.name)
  return { paths: tags.map((tag) => ({ params: { tag } })), fallback: false }
}

export const getStaticProps = async ({ params }) => {
  let markdownContent = await getCachedContent()
  markdownContent = reorderByDate(filterDraftPosts(markdownContent))
  const taxonomy = getTaxonomy(markdownContent)
  const posts = markdownContent.filter((post) => (matter(post.value).data.tags ?? []).includes(params.tag))
  return { props: { tag: params.tag, posts, taxonomy } }
}

function Tag({ tag, posts, taxonomy }) {
  return (
    <>
      <Head>
        <title>{`#${tag} · Melon Sour`}</title>
      </Head>
      <PostIndex
        title={`#${tag}`}
        countLabel={`${posts.length} ${posts.length === 1 ? 'post' : 'posts'}`}
        taxonomy={taxonomy}
        selectedCategory="__none__"
        posts={posts}
        footer={
          <div className="mt-8 flex flex-wrap gap-6">
            <BackLink href="/posts/1">All posts</BackLink>
            <BackLink href="/tags">All tags</BackLink>
          </div>
        }
      />
    </>
  )
}

export default Tag
