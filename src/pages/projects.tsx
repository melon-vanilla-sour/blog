import Head from 'next/head'
import Link from 'next/link'

import { PageTitle } from '../components/deco'

const projects = [
  { link: '/post/holoview', imgSrc: '/projects/holoview-thumbnail.png', name: 'Holoview', description: 'A page to watch Hololive VTubers' },
  { link: '/post/nextjs-contentful-blog', imgSrc: '/projects/blog-thumbnail.png', name: 'Blog', description: 'A static generated blog' },
  { link: '/post/idol-sort', imgSrc: 'https://images.melonsour.com/20240531-idolsort.jpeg', name: 'Idol Sort', description: 'An app that sorts and ranks Idols' },
]

function Projects() {
  return (
    <>
      <Head>
        <title>Projects · Melon Sour</title>
      </Head>
      <PageTitle>Projects</PageTitle>
      <p className="mb-8 mt-3 font-serif text-[19px] text-ink-5">Things I've made</p>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6">
        {projects.map((project) => (
          <Link href={project.link} key={project.name}>
            <a className="tab-focus-outline group flex flex-col overflow-hidden rounded-[14px] border border-ink-2 bg-surface transition-colors hover:border-ink-3">
              <div className="aspect-[16/10] overflow-hidden border-b border-ink-2 bg-ink-1">
                <img src={project.imgSrc} alt="" loading="lazy" className="size-full object-cover object-top" />
              </div>
              <div className="flex flex-col gap-1.5 px-5 pb-5 pt-4">
                <h2 className="font-display text-[22px] font-bold tracking-tight text-ink-6 group-hover:text-accent">{project.name}</h2>
                <p className="text-[15px] text-ink-4">{project.description}</p>
                <span className="mt-2 text-sm font-semibold text-accent">Read the write-up →</span>
              </div>
            </a>
          </Link>
        ))}
      </div>
    </>
  )
}

export default Projects
