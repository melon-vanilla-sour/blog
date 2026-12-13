import { getCachedContent, postsPerPage } from '../../lib/remoteMd'
import { filterDraftPosts, reorderByDate } from '../../lib/utils'
import { getTaxonomy } from '../../lib/taxonomy'

import Pagination from '../../components/Pagination'
import PostIndex from '../../components/PostIndex'

export const getStaticPaths = async () => {
  let markdownContent = await getCachedContent()
  markdownContent = filterDraftPosts(markdownContent)
  const totalPages = Math.ceil(markdownContent.length / postsPerPage)
  const paths = []
  for (let page = 1; page <= totalPages; page++) {
    paths.push({ params: { page: page.toString() } })
  }
  return { paths, fallback: false }
}

export const getStaticProps = async ({ params }: { params: { page: number } }) => {
  let markdownContent = await getCachedContent()
  markdownContent = reorderByDate(filterDraftPosts(markdownContent))
  const taxonomy = getTaxonomy(markdownContent)
  const upperBound = params.page * postsPerPage
  const posts = markdownContent.slice(upperBound - postsPerPage, upperBound)
  const totalPages = Math.ceil(markdownContent.length / postsPerPage)
  return { props: { posts, totalPages, currentPage: params.page, taxonomy } }
}

function Posts({ posts, totalPages, currentPage, taxonomy }) {
  return (
    <PostIndex
      title="Posts"
      intro="Reviews, build logs and Blender experiments, newest first."
      countLabel={`${taxonomy.total} posts`}
      taxonomy={taxonomy}
      posts={posts}
      footer={<Pagination totalPages={totalPages} currentPage={currentPage} />}
    />
  )
}

export default Posts
