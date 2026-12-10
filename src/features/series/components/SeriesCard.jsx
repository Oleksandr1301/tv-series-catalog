import { ImageOff, Star } from 'lucide-react'
import { useState } from 'react'

const formatRating = new Intl.NumberFormat('uk-UA', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

export default function SeriesCard({ show, eagerPoster, onSelect }) {
  const { title, posterUrl, rating, genres, year } = show
  const [failedPoster, setFailedPoster] = useState(null)
  const hasPoster = posterUrl && failedPoster !== posterUrl

  return (
    <article
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm
        transition-[transform,box-shadow] duration-300 hover:shadow-lg motion-safe:hover:-translate-y-1 motion-reduce:transition-none"
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-accent-soft">
        {hasPoster ? (
          <img
            className="size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
            src={posterUrl}
            alt=""
            loading={eagerPoster ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setFailedPoster(posterUrl)}
          />
        ) : (
          <div className="grid size-full place-content-center justify-items-center gap-2 text-sm font-medium text-accent">
            <ImageOff size={26} aria-hidden="true" />
            Постер відсутній
          </div>
        )}

        {rating !== null && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 text-sm font-bold shadow-sm">
            <Star size={13} className="fill-accent text-accent" aria-hidden="true" />
            <span className="sr-only">Рейтинг: </span>
            {formatRating.format(rating)}
            <span className="sr-only"> з 10</span>
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h2 className="text-lg leading-tight font-bold wrap-anywhere">
          <button
            type="button"
            aria-haspopup="dialog"
            className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none
              focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-accent"
            onClick={(event) => onSelect(show, event.currentTarget)}
          >
            {title}
          </button>
        </h2>
        <p className="text-sm text-muted">
          {year ?? 'Рік невідомий'}
          {rating === null && ' · Без оцінки'}
        </p>
        <p className="mt-auto pt-1 text-sm leading-snug text-accent">
          {genres.length ? <span lang="en">{genres.join(' · ')}</span> : 'Жанр не вказано'}
        </p>
      </div>
    </article>
  )
}
