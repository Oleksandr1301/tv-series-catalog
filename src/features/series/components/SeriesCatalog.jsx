import { CircleAlert, Clapperboard, RotateCw } from 'lucide-react'
import { useShows } from '../hooks/useShows.js'
import SeriesGrid from './SeriesGrid.jsx'
import SeriesSkeleton from './SeriesSkeleton.jsx'

export default function SeriesCatalog() {
  const { status, shows, retry } = useShows()
  const isLoading = status === 'loading'

  return (
    <section aria-labelledby="catalog-title">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-6 sm:mb-8">
        <h1 id="catalog-title" className="text-4xl font-bold tracking-tight sm:text-6xl">
          Каталог серіалів
        </h1>
        {status === 'success' && shows.length > 0 && (
          <span className="rounded-full bg-accent-soft px-3 py-1 text-sm font-semibold text-accent">
            Серіалів у каталозі: {shows.length}
          </span>
        )}
      </div>

      <p className="sr-only" role="status">
        {isLoading && 'Завантажуємо серіали…'}
        {status === 'success' && (shows.length ? `Завантажено серіалів: ${shows.length}` : 'Серіалів поки немає.')}
        {status === 'error' && 'Не вдалося завантажити серіали.'}
      </p>

      <div aria-busy={isLoading}>
        {isLoading && <SeriesSkeleton />}

        {status === 'error' && (
          <div className="rounded-2xl border border-line bg-white p-8 text-center sm:p-12">
            <CircleAlert className="mx-auto mb-4 text-accent" aria-hidden="true" />
            <h2 className="text-xl font-semibold">Не вдалося завантажити серіали</h2>
            <p className="mt-2 text-muted">Перевірте підключення та повторіть запит до TVmaze.</p>
            <button
              type="button"
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-accent px-4 py-2.5 font-semibold text-white transition-colors hover:bg-ink motion-reduce:transition-none"
              onClick={retry}
            >
              <RotateCw size={16} aria-hidden="true" />
              Спробувати ще раз
            </button>
          </div>
        )}

        {status === 'success' && (shows.length ? (
          <SeriesGrid shows={shows} />
        ) : (
          <div className="rounded-2xl border border-line bg-white p-10 text-center">
            <Clapperboard className="mx-auto mb-4 text-accent" aria-hidden="true" />
            <h2 className="text-xl font-semibold">Серіалів поки немає</h2>
          </div>
        ))}
      </div>
    </section>
  )
}
