import { useState } from 'react'
import { CircleAlert, Clapperboard, RotateCw, Search } from 'lucide-react'
import { useShows } from '../hooks/useShows.js'
import SeriesDetailsModal from './SeriesDetailsModal.jsx'
import SeriesGrid from './SeriesGrid.jsx'
import SeriesSkeleton from './SeriesSkeleton.jsx'

export default function SeriesCatalog() {
  const { status, shows, retry } = useShows()
  const [query, setQuery] = useState('')
  const [selection, setSelection] = useState(null)
  const isLoading = status === 'loading'
  const normalizedQuery = query.trim().toLowerCase()
  const matchingShows = normalizedQuery
    ? shows.filter(({ title }) => title.toLowerCase().includes(normalizedQuery))
    : shows
  const emptyMessage = normalizedQuery ? 'Серіалів не знайдено' : 'Серіалів поки немає'
  const countLabel = normalizedQuery ? 'Знайдено серіалів' : 'Серіалів у каталозі'

  return (
    <section aria-labelledby="catalog-title">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-6 sm:mb-8">
        <h1 id="catalog-title" className="text-4xl font-bold tracking-tight sm:text-6xl">
          Каталог серіалів
        </h1>
        {status === 'success' && (
          <span className="rounded-full bg-accent-soft px-3 py-1 text-sm font-semibold text-accent">
            {countLabel}: {matchingShows.length}
          </span>
        )}
      </div>

      {status === 'success' && (
        <div className="relative mb-7 sm:mb-8 sm:max-w-md">
          <Search className="pointer-events-none absolute inset-y-0 left-4 my-auto text-muted" size={20} aria-hidden="true" />
          <input
            type="search"
            aria-label="Пошук за назвою серіалу"
            placeholder="Пошук за назвою серіалу"
            className="w-full rounded-xl border border-search-border bg-surface py-3 pl-12 pr-4 text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      )}

      <p className="sr-only" role="status">
        {isLoading && 'Завантажуємо серіали…'}
        {status === 'success' && (matchingShows.length ? `${countLabel}: ${matchingShows.length}` : emptyMessage)}
        {status === 'error' && 'Не вдалося завантажити серіали.'}
      </p>

      <div aria-busy={isLoading}>
        {isLoading && <SeriesSkeleton />}

        {status === 'error' && (
          <div className="rounded-2xl border border-line bg-surface p-8 text-center sm:p-12">
            <CircleAlert className="mx-auto mb-4 text-accent" aria-hidden="true" />
            <h2 className="text-xl font-semibold">Не вдалося завантажити серіали</h2>
            <p className="mt-2 text-muted">Перевірте підключення та повторіть запит до TVmaze.</p>
            <button
              type="button"
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-accent px-4 py-2.5 font-semibold text-on-accent transition-colors hover:bg-ink hover:text-on-ink motion-reduce:transition-none"
              onClick={retry}
            >
              <RotateCw size={16} aria-hidden="true" />
              Спробувати ще раз
            </button>
          </div>
        )}

        {status === 'success' && (matchingShows.length ? (
          <SeriesGrid shows={matchingShows} onSelect={(show, trigger) => setSelection({ show, trigger })} />
        ) : (
          <div className="rounded-2xl border border-line bg-surface p-10 text-center">
            <Clapperboard className="mx-auto mb-4 text-accent" aria-hidden="true" />
            <h2 className="text-xl font-semibold">{emptyMessage}</h2>
          </div>
        ))}
      </div>
      {selection && (
        <SeriesDetailsModal
          show={selection.show}
          trigger={selection.trigger}
          onDismiss={() => setSelection(null)}
        />
      )}
    </section>
  )
}
