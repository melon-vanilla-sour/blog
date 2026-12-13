import Head from 'next/head'

import MobileNavigation from '../MobileNavigation'
import Header from '../Header'

const Footer = () => (
  <footer className="mt-auto border-t border-ink-2 bg-surface">
    <div className="mx-auto max-w-[1040px] px-5 pb-24 pt-8 text-sm text-ink-4 sm:px-8 sm:pb-8">© Melon Sour · Writing since 2022</div>
  </footer>
)

const Main = ({ children }) => {
  return (
    <>
      <Head>
        <title>Melon Sour</title>
        <meta name="author" content="Melon Sour" />
        <meta name="description" content="A blog about programming, games and tech" />
      </Head>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="mx-auto w-full max-w-[1040px] flex-1 px-5 pb-24 pt-10 sm:px-8 sm:pt-14">{children}</main>
        <Footer />
      </div>
      <MobileNavigation />
    </>
  )
}

export default Main
