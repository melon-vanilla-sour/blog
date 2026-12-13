import Head from 'next/head'

import { filterDraftPosts } from '../lib/utils'
import { getCachedContent } from '../lib/remoteMd'
import { countTags } from '../lib/taxonomy'
import { BackLink, PageTitle, TagPill } from '../components/deco'

export const getStaticProps = async () => {
  let markdownContent = await getCachedContent()
  markdownContent = filterDraftPosts(markdownContent)
  return { props: { tags: countTags(markdownContent) } }
}

function Tags({ tags }) {
  return (
    <>
      <Head>
        <title>Tags · Melon Sour</title>
      </Head>
      <BackLink href="/posts/1">All posts</BackLink>
      <div className="mb-8 mt-1">
        <PageTitle aside={`${tags.length} tags`}>Tags</PageTitle>
      </div>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <TagPill key={tag.name} name={tag.name} count={tag.count} href={`/tags/${tag.name}`} />
        ))}
      </div>
    </>
  )
}

export default Tags
