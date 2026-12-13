import { useRouter } from 'next/router'
import Link from 'next/link'
import ErrorPage from 'next/error'
import Head from 'next/head'

import remarkUnwrapImages from 'remark-unwrap-images'
import remarkGfm from 'remark-gfm'
import remarkGemoji from 'remark-gemoji'
import matter from 'gray-matter'

import { filterDraftPosts, getImageUrls, isInternalLink } from '../../lib/utils'
import { getCachedContent } from '../../lib/remoteMd'

import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/cjs/styles/prism'

import { serialize } from 'next-mdx-remote/serialize'
import { MDXRemote } from 'next-mdx-remote'

import dayjs from 'dayjs'

import { BackLink, CategoryChip, TagPill } from '../../components/deco'
import { buildCategoryColorMap, readingMinutes } from '../../lib/taxonomy'

export const getStaticPaths = async () => {
  let markdownContent = await getCachedContent()
  markdownContent = filterDraftPosts(markdownContent)
  const paths = markdownContent.map((post) => {
    const { data: { slug = '' } } = matter(post.value)  // @ts-ignore
    return { params: { slug } }
  })
  return { paths, fallback: false }
}

export const getStaticProps = async ({ params }: { params: { slug: string } }) => {
  let markdownContent = await getCachedContent()
  markdownContent = filterDraftPosts(markdownContent)

  const post = markdownContent.find((post) => {
    const { data: { slug = '' } } = matter(post.value)
    return slug == params.slug
  })

  const {
    content,
    data: { title = '', slug = '', category = '', tags = [], created },
    // @ts-ignore
  } = matter(post.value)

  const markdownSource = await serialize(content, {
    mdxOptions: { remarkPlugins: [remarkUnwrapImages, remarkGfm, remarkGemoji] },
  })
  const createdString = dayjs(created).format('DD MMM YYYY')
  const categoryColor = buildCategoryColorMap(markdownContent)[category] ?? null
  const minutes = readingMinutes(content)
  const thumbnail = getImageUrls(content) ? getImageUrls(content)[0] : null

  const h2Regex = /^## (.*)$/gm
  const tableOfContents = []
  let match
  while ((match = h2Regex.exec(content)) !== null) {
    tableOfContents.push(match[1])
  }

  return {
    props: { toc: tableOfContents, post: markdownSource, slug, title, category, categoryColor, tags, created: createdString, minutes, thumbnail },
  }
}

// Custom code block with a small language tab header
const CodeBlock = ({ language, children, ...props }) => {
  const codeStyle = {
    ...oneDark,
    'pre[class*="language-"]': {
      ...oneDark['pre[class*="language-"]'],
      margin: 0,
      borderRadius: 0,
      background: '#141414',
      fontFamily: 'var(--font-mono)',
    },
    'code[class*="language-"]': {
      ...oneDark['code[class*="language-"]'],
      background: '#141414',
      fontFamily: 'var(--font-mono)',
    },
  }
  return (
    <div className="mb-8 overflow-hidden rounded-xl border border-ink-2 font-sans">
      <div className="flex items-center bg-[#1f1f1f] px-4 py-2">
        <span className="text-xs font-medium text-[#a8a8a8]">{language}</span>
      </div>
      <SyntaxHighlighter
        {...props}
        style={codeStyle}
        language={language}
        PreTag="div"
        customStyle={{ border: 'none', borderRadius: 0, margin: 0, fontFamily: 'var(--font-mono)' }}
      >
        {String(children).replace(/\n$/, '')}
      </SyntaxHighlighter>
    </div>
  )
}

const Post = ({ toc, post, slug, title, category, categoryColor, tags, created, minutes, thumbnail }) => {
  const router = useRouter()
  if (!router.isFallback && !slug) {
    return <ErrorPage statusCode={404} />
  }

  const components = {
    h2: ({ children, ...props }) => (
      <h2 id={String(children)} className="mb-4 mt-12 font-display text-[28px] font-bold leading-tight tracking-tight text-ink-6" {...props}>
        {children}
      </h2>
    ),
    h3: ({ children, ...props }) => (
      <h3 className="mb-3 mt-8 font-display text-[22px] font-semibold leading-snug tracking-tight text-ink-6" {...props}>
        {children}
      </h3>
    ),
    p: ({ children, ...props }) => (
      <p className="mb-6" {...props}>
        {children}
      </p>
    ),
    a: ({ node, href, ...props }) => (
      <a
        className="text-accent underline decoration-1 underline-offset-[3px] hover:decoration-2"
        target={isInternalLink(href) ? '_self' : '_blank'}
        href={href}
        {...props}
      />
    ),
    ul: ({ children, ...props }) => (
      <ul className="mb-6 list-disc space-y-1.5 pl-6" {...props}>
        {children}
      </ul>
    ),
    li: ({ children, ...props }) => <li {...props}>{children}</li>,
    ol: ({ children, ...props }) => (
      <ol className="mb-6 list-decimal space-y-1.5 pl-6" {...props}>
        {children}
      </ol>
    ),
    // Every image, including the first, sits at the full width of the text column
    img: ({ node, src, alt, ...props }) => (
      <img src={src} alt={alt} loading="lazy" className="mb-8 mt-2 block h-auto w-full rounded-xl bg-ink-1" {...props} />
    ),
    code: ({ node, inline, className, children, ...props }) => {
      const match = /language-(\w+)/.exec(className || '')
      if (!inline && match) {
        return (
          <CodeBlock language={match[1]} {...props}>
            {children}
          </CodeBlock>
        )
      }
      return (
        <code className="inline-code px-1.5 py-0.5 font-mono text-[0.85em] text-ink-6" {...props}>
          {children}
        </code>
      )
    },
    blockquote: ({ children, ...props }) => (
      <blockquote className="mb-6 border-l-2 border-ink-3 pl-5 italic text-ink-4" {...props}>
        {children}
      </blockquote>
    ),
    table: ({ children, ...props }) => (
      <div className="mb-8 overflow-x-auto rounded-xl border border-ink-2 font-sans">
        <table className="w-full border-collapse text-sm" {...props}>
          {children}
        </table>
      </div>
    ),
    thead: ({ children, ...props }) => (
      <thead className="bg-ink-1" {...props}>
        {children}
      </thead>
    ),
    tbody: ({ children, ...props }) => <tbody {...props}>{children}</tbody>,
    tr: ({ children, ...props }) => (
      <tr className="border-b border-ink-2 last:border-0" {...props}>
        {children}
      </tr>
    ),
    th: ({ children, ...props }) => (
      <th className="px-4 py-2 text-left font-semibold text-ink-6" {...props}>
        {children}
      </th>
    ),
    td: ({ children, ...props }) => (
      <td className="px-4 py-2 text-ink-5" {...props}>
        {children}
      </td>
    ),
  }

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={`A post about ${tags}`} />
        <meta property="og:title" content={title} key="ogTitle" />
        <meta property="og:url" content={`https://www.melonsour.com/${slug}`} key="ogUrl" />
        {thumbnail && <meta property="og:image" content={thumbnail} key="ogImage" />}
      </Head>

      <article className="mx-auto max-w-[720px]">
        <header className="mb-10">
          <BackLink href="/posts/1">All posts</BackLink>
          {category && (
            <div className="mt-2">
              <CategoryChip category={category} color={categoryColor} href={`/categories/${category}`} />
            </div>
          )}
          {title && <h1 className="display-heading mb-5 mt-3.5 text-[34px] leading-[1.08] sm:text-5xl">{title}</h1>}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-ink-2 py-4 text-sm text-ink-4">
            <span>{created}</span>
            <span aria-hidden="true">·</span>
            <span>{minutes} min read</span>
          </div>
        </header>

        <div className="font-serif text-lg leading-[1.7] text-ink-5 sm:text-[19px]">
          <MDXRemote {...post} components={components} />
        </div>

        {tags && tags.length > 0 && (
          <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-ink-2 pt-5 text-sm">
            <span className="mr-1 font-semibold text-ink-6">Tags</span>
            {tags.map((tag) => (
              <TagPill key={tag} name={tag} href={`/tags/${tag}`} />
            ))}
          </div>
        )}

        <div className={`${tags && tags.length > 0 ? 'mt-8' : 'mt-12 border-t border-ink-2 pt-8'}`}>
          <Link href="/posts/1">
            <a className="tab-focus-outline inline-flex min-h-11 items-center rounded-[10px] border border-ink-3 bg-surface px-5 text-[15px] font-semibold text-ink-6 hover:border-ink-4 hover:text-ink-6">
              ← All posts
            </a>
          </Link>
        </div>
      </article>
    </>
  )
}

export default Post
