import Link from 'next/link'
import dayjs from 'dayjs'
import matter from 'gray-matter'

import { doNotRender, getImageUrls } from '../lib/utils'
import { CategoryChip } from './deco'

/* One post in a post list: date, title, category pill and thumbnail. */
const Card = ({ post, colorMap = {} }: { post: string; colorMap?: Record<string, string> }) => {
  const {
    content,
    data: { title = '', slug = '', category = '', created },
  } = matter(post)
  const thumbnail = getImageUrls(content) ? getImageUrls(content)[0] : null
  if (doNotRender(slug)) {
    return null
  }
  return (
    <div className="tab-focus-outline-nested border-b border-ink-2">
      <Link href={`/post/${slug}`}>
        <a className="group flex items-center gap-4 py-5 sm:gap-6">
          <div className="hidden w-[76px] shrink-0 flex-col sm:flex">
            <span className="font-semibold text-ink-6">{created && dayjs(created).format('DD MMM')}</span>
            <span className="text-sm text-ink-4">{created && dayjs(created).format('YYYY')}</span>
          </div>

          <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
            <span className="text-xs text-ink-4 sm:hidden">{created && dayjs(created).format('DD MMM YYYY')}</span>
            <h2 className="line-clamp-2 font-display text-lg font-semibold leading-snug text-ink-6 transition-colors group-hover:text-accent sm:text-[21px]">
              {title}
            </h2>
            {category && <CategoryChip category={category} color={colorMap[category]} />}
          </div>

          <div className="aspect-[3/2] w-28 shrink-0 overflow-hidden rounded-[10px] bg-ink-1 sm:w-36">
            <img src={thumbnail ?? '/ogp.png'} alt="" loading="lazy" className="size-full object-cover" />
          </div>
        </a>
      </Link>
    </div>
  )
}

export default Card
