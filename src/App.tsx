import { useEffect, useState } from 'react'
import { About } from '@/components/About'
import { Border } from '@/components/Border'
import { Hero } from '@/components/Hero'
import { NotFound } from '@/components/NotFound'
import { Projects } from '@/components/Projects'
import { useI18n } from '@/i18n/context'

const CURRENT_YEAR = new Date().getFullYear()

function isHomePath(pathname: string): boolean {
  return pathname === '/' || pathname === '' || pathname === '/index.html'
}

export function App() {
  const { messages } = useI18n()
  const [pathname, setPathname] = useState(() => window.location.pathname)

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigateHome = () => {
    window.history.pushState({}, '', '/')
    setPathname('/')
    window.scrollTo({ top: 0 })
  }

  if (!isHomePath(pathname)) {
    return <NotFound onGoHome={navigateHome} />
  }

  return (
    <main className="page">
      <Border />
      <Hero />
      <About />
      <Projects />
      <footer className="site-footer">
        <span>© {CURRENT_YEAR} Jack Mason</span>
        <a
          href="https://github.com/mrsideshowjack/jack-mason-dev"
          target="_blank"
          rel="noopener noreferrer"
        >
          {messages.footer.source}
        </a>
      </footer>
    </main>
  )
}
