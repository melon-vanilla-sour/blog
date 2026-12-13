import Link from 'next/link'
import { useRouter } from 'next/router'

import ThemeSwitch from './ThemeSwitch'

export const currentSection = (pathname: string) => {
  if (pathname.includes('post') || pathname.includes('categories') || pathname.includes('tags')) return 'posts'
  if (pathname.includes('projects')) return 'projects'
  return 'about'
}

const Header = () => {
  const router = useRouter()
  const current = currentSection(router.pathname)

  const navLink = (href: string, label: string, page: string) => (
    <Link href={href}>
      <a
        aria-current={current === page ? 'page' : undefined}
        className={`tab-focus-outline px-3.5 py-2.5 text-[15px] font-medium ${
          current === page
            ? 'font-semibold text-accent underline decoration-2 underline-offset-[6px] hover:text-accent'
            : 'text-ink-5 hover:text-ink-6'
        }`}
      >
        {label}
      </a>
    </Link>
  )

  return (
    <header className="border-b border-ink-2">
      <div className="mx-auto flex max-w-[1040px] items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
        <Link href="/posts/1">
          <a className="tab-focus-outline flex items-center gap-3 font-display text-[21px] font-extrabold tracking-tight text-ink-6 hover:text-ink-6">
            <img src="/melon-sour.png" width="32" height="32" alt="" className="rounded-md [image-rendering:pixelated]" />
            Melon Sour
          </a>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-0.5 sm:flex">
          {navLink('/about', 'About', 'about')}
          {navLink('/posts/1', 'Posts', 'posts')}
          {navLink('/projects', 'Projects', 'projects')}
          <ThemeSwitch className="ml-2" />
        </nav>
      </div>
    </header>
  )
}

export default Header
