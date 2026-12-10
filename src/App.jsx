import { useState } from 'react'
import { Clapperboard, Moon, Sun } from 'lucide-react'
import SeriesCatalog from './features/series/components/SeriesCatalog.jsx'

export default function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme)
  const isDark = theme === 'dark'

  function toggleTheme() {
    const nextTheme = isDark ? 'light' : 'dark'
    document.documentElement.dataset.theme = nextTheme
    setTheme(nextTheme)

    try {
      localStorage.setItem('serieshub-theme', nextTheme)
    } catch {
      // The selected theme stays active for this page.
    }
  }

  return (
    <>
      <header className="border-b border-line bg-surface">
        <div className="page-width flex h-18 items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-ink text-on-ink">
            <Clapperboard size={20} aria-hidden="true" />
          </span>
          <span className="text-xl font-bold tracking-tight">
            Series<span className="text-accent">Hub</span>
          </span>
          <button
            type="button"
            aria-label="Темна тема"
            aria-pressed={isDark}
            className="ml-auto grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl border border-line bg-surface text-accent hover:bg-accent-soft"
            onClick={toggleTheme}
          >
            {isDark ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
          </button>
        </div>
      </header>

      <main className="page-width flex-1 py-11 sm:py-16">
        <SeriesCatalog />
      </main>

      <footer className="border-t border-line">
        <div className="page-width py-6 text-sm text-muted">
          Джерело даних —{' '}
          <a className="font-semibold text-ink underline underline-offset-4" href="https://www.tvmaze.com/">
            TVmaze
          </a>
        </div>
      </footer>
    </>
  )
}
