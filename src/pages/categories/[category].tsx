import Head from 'next/head'
import matter from 'gray-matter'

import { capitalizeString, filterDraftPosts, reorderByDate } from '../../lib/utils'
import { getCachedContent } from '../../lib/remoteMd'
import { getTaxonomy } from '../../lib/taxonomy'

import PostIndex from '../../components/PostIndex'

export const getStaticPaths = async () => {
  let markdownContent = await getCachedContent()
  markdownContent = filterDraftPosts(markdownContent)
  const categories = getTaxonomy(markdownContent).categories.map((c) => c.name)
  return { paths: categories.map((category) => ({ params: { category } })), fallback: false }
}

export const getStaticProps = async ({ params }) => {
  let markdownContent = await getCachedContent()
  markdownContent = reorderByDate(filterDraftPosts(markdownContent))
  const taxonomy = getTaxonomy(markdownContent)
  const posts = markdownContent.filter((post) => matter(post.value).data.category == params.category)
  return { props: { category: params.category, posts, taxonomy } }
}

function Category({ category, posts, taxonomy }) {
  return (
    <>
      <Head>
        <title>{`${capitalizeString(category)} · Melon Sour`}</title>
      </Head>
      <PostIndex
        title="Posts"
        intro="Reviews, build logs and Blender experiments, newest first."
        countLabel={`${posts.length} ${posts.length === 1 ? 'post' : 'posts'} in ${capitalizeString(category)}`}
        taxonomy={taxonomy}
        selectedCategory={category}
        posts={posts}
      />
    </>
  )
}

export default Category
