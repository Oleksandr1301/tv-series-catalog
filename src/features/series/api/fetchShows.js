const SHOWS_URL = 'https://api.tvmaze.com/shows'

export async function fetchShows(signal) {
  const response = await fetch(SHOWS_URL, { signal })

  if (!response.ok) {
    throw new Error('TVmaze returned HTTP ' + response.status)
  }

  const shows = await response.json()
  if (!Array.isArray(shows) || shows.some((show) =>
    !Number.isInteger(show?.id) || typeof show.name !== 'string' || !show.name.trim()
  )) {
    throw new Error('Unexpected TVmaze response')
  }

  return shows.map((show) => ({
    id: show.id,
    title: show.name,
    posterUrl: show.image?.medium || null,
    rating: Number.isFinite(show.rating?.average) ? show.rating.average : null,
    genres: Array.isArray(show.genres)
      ? show.genres.filter((genre) => typeof genre === 'string' && genre.trim())
      : [],
    year: typeof show.premiered === 'string'
      ? (show.premiered.match(/^(\d{4})-\d{2}-\d{2}$/)?.[1] ?? null)
      : null,
  }))
}
