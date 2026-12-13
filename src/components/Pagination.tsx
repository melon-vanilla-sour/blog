import Link from 'next/link'

const box = 'tab-focus-outline flex h-11 items-center justify-center rounded-[10px] text-[15px] font-semibold'

const Pagination = ({ totalPages, currentPage }: { totalPages: number; currentPage: number }) => {
  const current = Number(currentPage)
  if (totalPages <= 1) return null

  const edgeLink = (label: string, page: number, enabled: boolean) =>
    enabled ? (
      <Link href={`/posts/${page}`}>
        <a className={`${box} border border-ink-3 bg-surface px-4 text-ink-6 hover:border-ink-4`}>{label}</a>
      </Link>
    ) : null

  return (
    <nav aria-label="Pagination" className="mt-10 flex flex-wrap items-center justify-center gap-2">
      {edgeLink('← Prev', current - 1, current > 1)}
      {[...Array(totalPages)].map((_, index) => {
        const page = index + 1
        const isActive = page === current
        return (
          <Link href={`/posts/${page}`} key={page}>
            <a
              aria-current={isActive ? 'page' : undefined}
              className={`${box} w-11 ${
                isActive
                  ? 'border-2 border-ink-6 bg-surface text-ink-6 hover:text-ink-6'
                  : 'border border-ink-3 bg-surface text-ink-6 hover:border-ink-4'
              }`}
            >
              {page}
            </a>
          </Link>
        )
      })}
      {edgeLink('Next →', current + 1, current < totalPages)}
    </nav>
  )
}

export default Pagination
