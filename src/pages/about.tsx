import Head from 'next/head'

import { PageTitle } from '../components/deco'

// Catppuccin Macchiato accents, shown the same in both themes
const PALETTE = ['#ed8796', '#ee99a0', '#f5a97f', '#eed49f', '#a6da95', '#8bd5ca', '#91d7e3', '#7dc4e4', '#8aadf4', '#b7bdf8', '#c6a0f6', '#f5bde6', '#f0c6c6', '#f4dbd6']
const LANGUAGES = ['TypeScript', 'Ruby', 'PHP']

const ContactRow = ({ label, value }: { label: string; value: string }) => (
  <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-4 border-b border-ink-2 py-3.5">
    <span className="text-sm text-ink-4">{label}</span>
    <span className="font-medium text-ink-6">{value}</span>
  </div>
)

function About() {
  return (
    <>
      <Head>
        <title>About · Melon Sour</title>
      </Head>
      <div className="mx-auto max-w-[656px] sm:pt-4">
        <img
          src="/melon-sour.png"
          alt="Melon Sour logo"
          width="72"
          height="72"
          className="mb-6 rounded-2xl border border-ink-2 bg-surface [image-rendering:pixelated]"
        />
        <PageTitle>About</PageTitle>
        <p className="mb-7 mt-3.5 font-serif text-[22px] leading-normal text-ink-5">Hi I'm a Software Engineer.</p>
        <div aria-hidden="true" className="mb-12 flex h-3 overflow-hidden rounded-full">
          {PALETTE.map((color) => (
            <span key={color} className="flex-1" style={{ background: color }} />
          ))}
        </div>

        <h2 className="mb-1 text-lg font-bold">Contact</h2>
        <div className="mb-10 border-t border-rule">
          <ContactRow label="Email" value="melonvanillasour[at]gmail.com" />
          <ContactRow label="Twitter" value="[at]melon_creamsour" />
        </div>

        <h2 className="mb-3.5 text-lg font-bold">Languages I'm using</h2>
        <div className="flex flex-wrap gap-2.5">
          {LANGUAGES.map((language) => (
            <span key={language} className="rounded-[10px] border border-ink-2 bg-surface px-4 py-2 text-[15px] font-semibold text-ink-6">
              {language}
            </span>
          ))}
        </div>
      </div>
    </>
  )
}

export default About
