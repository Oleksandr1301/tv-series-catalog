import { Clapperboard } from 'lucide-react'
import SeriesCatalog from './features/series/components/SeriesCatalog.jsx'

export default function App() {
  return (
    <>
      <header className="border-b border-line bg-white">
        <div className="page-width flex h-18 items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-ink text-white">
            <Clapperboard size={20} aria-hidden="true" />
          </span>
          <span className="text-xl font-bold tracking-tight">
            Series<span className="text-accent">Hub</span>
          </span>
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
