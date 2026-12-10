import { ImageOff, X } from 'lucide-react'
import { useId, useLayoutEffect, useRef, useState } from 'react'

const ratingFormat = new Intl.NumberFormat('uk-UA', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

function isOutsideDialog({ currentTarget, clientX, clientY }) {
  const { left, right, top, bottom } = currentTarget.getBoundingClientRect()
  return clientX < left || clientX >= right || clientY < top || clientY >= bottom
}

export default function SeriesDetailsModal({ show, trigger, onDismiss }) {
  const dialogRef = useRef(null)
  const backdropPress = useRef(null)
  const titleId = useId()
  const [posterFailed, setPosterFailed] = useState(false)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    dialog.showModal()

    return () => {
      dialog.close()
      trigger.focus({ preventScroll: true })
    }
  }, [trigger])

  const details = [
    ['Рейтинг', show.rating === null ? 'Без оцінки' : ratingFormat.format(show.rating) + ' з 10'],
    ['Жанри', show.genres.join(' · ') || 'Жанр не вказано'],
    ['Прем’єра', show.year],
    ['Статус', show.status],
    ['Мова', show.language],
    ['Тривалість епізоду', show.runtime === null ? null : show.runtime + ' хв'],
  ]

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-3xl
        overflow-auto overscroll-contain rounded-2xl border border-line bg-surface text-ink shadow-xl backdrop:bg-black/65"
      onCancel={(event) => {
        event.preventDefault()
        onDismiss()
      }}
      onPointerDown={(event) => {
        if (!event.isPrimary) return
        backdropPress.current = event.button === 0 && isOutsideDialog(event)
          ? { pointerId: event.pointerId, completed: false }
          : null
      }}
      onPointerUp={(event) => {
        const press = backdropPress.current
        if (press?.pointerId !== event.pointerId) return
        press.completed = isOutsideDialog(event)
      }}
      onPointerCancel={(event) => {
        if (backdropPress.current?.pointerId === event.pointerId) backdropPress.current = null
      }}
      onClick={(event) => {
        const press = backdropPress.current
        backdropPress.current = null
        if (press?.completed && event.target === event.currentTarget) onDismiss()
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Tab') return
        const controls = event.currentTarget.querySelectorAll('button, a[href]')
        const boundary = event.shiftKey ? controls[0] : controls[controls.length - 1]
        if (document.activeElement === boundary) {
          event.preventDefault()
          const next = event.shiftKey ? controls[controls.length - 1] : controls[0]
          next.focus()
        }
      }}
    >
      <div>
        <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-surface px-4 py-3 sm:px-6">
          <h2 id={titleId} className="min-w-0 text-2xl font-bold wrap-anywhere">{show.title}</h2>
          <button
            type="button"
            autoFocus
            aria-label="Закрити деталі серіалу"
            className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-lg bg-accent-soft text-accent"
            onClick={onDismiss}
          >
            <X size={22} aria-hidden="true" />
          </button>
        </header>

        <div className="grid gap-5 p-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:p-6">
          <div className="aspect-[2/3] w-full max-w-44 self-start overflow-hidden rounded-xl bg-accent-soft">
            {show.posterUrl && !posterFailed ? (
              <img
                src={show.posterUrl}
                alt=""
                className="size-full object-cover"
                onError={() => setPosterFailed(true)}
              />
            ) : (
              <div className="grid size-full place-content-center justify-items-center gap-2 text-sm font-medium text-accent">
                <ImageOff size={26} aria-hidden="true" />
                Постер відсутній
              </div>
            )}
          </div>
          <div className="min-w-0 space-y-4 wrap-anywhere">
            <dl className="grid gap-2 text-sm">
              {details.filter(([, value]) => value).map(([label, value]) => (
                <div key={label}>
                  <dt className="inline font-semibold">{label}: </dt>
                  <dd className="inline text-muted">{value}</dd>
                </div>
              ))}
            </dl>
            <section aria-label="Опис серіалу">
              <h3 className="mb-1 font-semibold">Опис</h3>
              <p className="whitespace-pre-line text-muted">{show.summary ?? 'Опис відсутній'}</p>
            </section>
            {show.sourceUrl && (
              <a className="inline-block font-semibold text-accent underline" href={show.sourceUrl}>
                Дивитися на TVmaze
              </a>
            )}
          </div>
        </div>
      </div>
    </dialog>
  )
}
