const SHOWS_URL = 'https://api.tvmaze.com/shows'

function optionalText(value) {
  return typeof value === 'string' && value.trim() ? value.trim() : null
}

function summaryText(value) {
  const html = optionalText(value)
  if (!html) return null

  // Template contents stay inert and only the extracted text is rendered.
  const template = document.createElement('template')
  template.innerHTML = html
  template.content.querySelectorAll('script, style, template').forEach((node) => node.remove())
  template.content.querySelectorAll('br, p, div, li').forEach((node) => {
    if (node.matches('br')) node.replaceWith('\n')
    else node.after('\n\n')
  })
  return optionalText(template.content.textContent.replace(/\n{3,}/g, '\n\n'))
}

function tvmazeUrl(value) {
  const url = URL.canParse(value) ? new URL(value) : null
  return url?.origin === 'https://www.tvmaze.com'
    && !url.username && !url.password
    && /^\/shows\/\d+(?:\/|$)/.test(url.pathname)
    ? url.href
    : null
}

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
    summary: summaryText(show.summary),
    status: optionalText(show.status),
    language: optionalText(show.language),
    runtime: [show.runtime, show.averageRuntime].find((value) => Number.isFinite(value) && value > 0) ?? null,
    sourceUrl: tvmazeUrl(show.url),
    year: typeof show.premiered === 'string'
      ? (show.premiered.match(/^(\d{4})-\d{2}-\d{2}$/)?.[1] ?? null)
      : null,
  }))
}
