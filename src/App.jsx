import { useEffect, useState } from 'react'

const showsUrl = 'https://api.tvmaze.com/shows?page=0'
const showLimit = 24
const requestTimeoutMs = 15_000
const ratingFormatter = new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 1 })

async function fetchShows(signal) {
  const response = await fetch(showsUrl, { signal })

  if (!response.ok) {
    throw new Error(`TVmaze returned HTTP ${response.status}`)
  }

  const data = await response.json()

  if (!Array.isArray(data)) {
    throw new Error('TVmaze returned an invalid show list')
  }

  const shows = data.slice(0, showLimit)

  if (shows.some((show) => !Number.isInteger(show?.id) || typeof show.name !== 'string' || !show.name.trim())) {
    throw new Error('TVmaze returned an invalid show')
  }

  return shows
}

function ShowCard({ show, index }) {
  const [posterFailed, setPosterFailed] = useState(false)
  const posterUrl = show.image?.medium
  const year = typeof show.premiered === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(show.premiered)
    ? show.premiered.slice(0, 4)
    : 'Невідомо'
  const rating = show.rating?.average

  return (
    <article className="h-full overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
      <div className="aspect-2/3 bg-accent-soft">
        {typeof posterUrl === 'string' && posterUrl && !posterFailed ? (
          <img
            className="h-full w-full object-cover"
            src={posterUrl}
            alt=""
            width="210"
            height="295"
            loading={index < 4 ? 'eager' : 'lazy'}
            onError={() => setPosterFailed(true)}
          />
        ) : (
          <div className="grid h-full place-items-center p-3 text-center text-sm font-medium text-accent">
            Постер недоступний
          </div>
        )}
      </div>
      <div className="p-3.5 sm:p-5">
        <h2 className="wrap-break-word text-base leading-tight font-semibold sm:text-lg" lang={show.language === 'English' ? 'en' : undefined}>
          {show.name}
        </h2>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          <p className="text-muted">
            <span className="sr-only">Рік прем’єри </span>
            {year}
          </p>
          <p className="rounded-full bg-accent-soft px-2.5 py-1 font-semibold text-accent">
            <span className="sr-only">Рейтинг </span>
            {Number.isFinite(rating) ? (
              <><span aria-hidden="true">★ </span>{ratingFormatter.format(rating)}<span className="sr-only"> із 10</span></>
            ) : 'Без оцінки'}
          </p>
        </div>
      </div>
    </article>
  )
}

export default function App() {
  const [result, setResult] = useState({ status: 'loading' })
  const [search, setSearch] = useState('')
  const query = search.trim().toLowerCase()
  const matchingShows = result.shows?.filter((show) => show.name.toLowerCase().includes(query)) ?? []

  useEffect(() => {
    const controller = new AbortController()
    const timeout = window.setTimeout(() => {
      controller.abort()
      setResult({ status: 'error' })
    }, requestTimeoutMs)

    fetchShows(controller.signal).then(
      (shows) => {
        if (!controller.signal.aborted) setResult({ status: 'ready', shows })
      },
      () => {
        if (!controller.signal.aborted) setResult({ status: 'error' })
      },
    ).finally(() => window.clearTimeout(timeout))

    return () => {
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [])

  return (
    <div className="min-h-screen border-t-4 border-accent bg-paper text-ink">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-13 lg:px-12">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-b border-line pb-5 sm:mb-8 sm:pb-7">
          <h1 className="font-display text-4xl leading-none font-bold tracking-tight sm:text-6xl">
            Каталог серіалів
          </h1>
          <a
            href="https://www.tvmaze.com/"
            className="rounded-sm text-sm text-muted underline decoration-line decoration-2 underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            Дані TVmaze
          </a>
        </header>

        {result.status === 'loading' && (
          <p role="status" className="flex items-center gap-3 rounded-2xl border border-line bg-white p-6 text-muted">
            <span aria-hidden="true" className="size-5 rounded-full border-2 border-accent/30 border-t-accent motion-safe:animate-spin" />
            Завантаження серіалів…
          </p>
        )}

        {result.status === 'error' && (
          <p role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 p-6 font-medium text-rose-900">
            Не вдалося завантажити серіали
          </p>
        )}

        {result.status === 'ready' && (
          <>
            <div className="mb-6 max-w-md">
              <label htmlFor="show-search" className="mb-2 block text-sm font-semibold">
                Пошук за назвою серіалу
              </label>
              <input
                id="show-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="w-full rounded-xl border border-line bg-white px-4 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              />
            </div>

            <div role="status">
              {matchingShows.length === 0 && (
                <p className="rounded-2xl border border-line bg-white p-6 text-muted">Серіалів не знайдено</p>
              )}
            </div>

            {matchingShows.length > 0 && (
              <ul role="list" className="grid grid-cols-1 gap-4 min-[340px]:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
                {matchingShows.map((show, index) => (
                  <li key={show.id}><ShowCard show={show} index={index} /></li>
                ))}
              </ul>
            )}
          </>
        )}
      </main>
    </div>
  )
}
