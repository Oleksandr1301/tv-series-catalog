# <img src="public/favicon.svg" width="32" height="32" alt=""> SeriesHub

A responsive, Ukrainian-language TV series catalog for browsing and searching shows from TVmaze.

![React 19](https://img.shields.io/badge/React-19-61DAFB)
![Vite 7](https://img.shields.io/badge/Vite-7-646CFF)
![JavaScript](https://img.shields.io/badge/JavaScript-ES%20modules-F7DF1E)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4)
![GitHub Pages](https://img.shields.io/badge/Hosting-GitHub%20Pages-222222)
[![Deployment status](https://github.com/Oleksandr1301/tv-series-catalog/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/Oleksandr1301/tv-series-catalog/actions/workflows/deploy.yml)

## Live Demo

SeriesHub is live on GitHub Pages.

[oleksandr1301.github.io/tv-series-catalog](https://oleksandr1301.github.io/tv-series-catalog/)

## Project Overview

SeriesHub is a client-side React application that turns the first page of the TVmaze show index into a browsable catalog. The interface is in Ukrainian, and titles, genres, and summaries are displayed using the data supplied by TVmaze.

## Key Features

- **Series cards** display a poster, title, TVmaze rating, genres, and premiere year in a responsive grid.
- **Instant title search** matches partial titles without regard to case and shows the result count. Search is limited to the loaded TVmaze catalog.
- **Light and dark themes** can be switched from the header. The selected theme persists across reloads when local storage is available.
- **Series details** open in a native dialog with a synopsis, additional metadata, and a link to the corresponding TVmaze page when available.

## Screenshots

| Light Mode | Dark Mode |
| --- | --- |
| ![Desktop catalog in light mode](docs/screenshots/light-mode.png) | ![Desktop catalog in dark mode](docs/screenshots/dark-mode.png) |

| Series Details | Mobile View |
| --- | --- |
| ![Open series details dialog on desktop](docs/screenshots/series-details.png) | <img src="docs/screenshots/mobile-view.png" width="240" alt="Catalog at a mobile viewport size"> |

## Tech Stack

| Technology | Role |
| --- | --- |
| React 19 and JavaScript | Components, state, and browser interactions |
| Vite 7 | Development server and production builds |
| Tailwind CSS v4 | Responsive layouts, styling, and theme tokens |
| Lucide React | Interface icons |
| TVmaze API | Series metadata and poster URLs |
| ESLint, GitHub Actions, and GitHub Pages | Static checks, deployment workflow, and hosting |

## Application Architecture

`main.jsx` mounts `App`, which renders the site shell and manages the theme. `SeriesCatalog` owns the search query and selected show. It renders loading, error, empty, and populated states, then passes the filtered results to the grid and the selected record to the details dialog.

`useShows` manages request state and retries. `fetchShows` validates the response, normalizes optional fields, and extracts plain text from HTML summaries. The grid, cards, and dialog consume these same normalized records.

## Project Structure

```text
.github/workflows/deploy.yml   GitHub Pages build and deployment
docs/screenshots/              Desktop and mobile captures
public/favicon.svg             Application icon
src/
├── main.jsx                   React entry point
├── App.jsx                    Site shell and theme
├── index.css                  Tailwind entry point and theme styles
└── features/series/
    ├── api/fetchShows.js       TVmaze request and normalization
    ├── hooks/useShows.js      Request lifecycle and retry
    └── components/           Catalog, grid, cards, skeleton, and dialog
index.html                     HTML entry point and initial theme
vite.config.js                  Vite plugins and hosting base path
```

## Getting Started

Use Node.js 24 to match CI. The version range declared in `package.json` is `^20.19.0 || >=22.13.0`. Internet access is required to load the catalog and posters.

```sh
git clone https://github.com/Oleksandr1301/tv-series-catalog.git
cd tv-series-catalog
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Available npm Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the development server at the root path |
| `npm run lint` | Run ESLint with zero warnings allowed |
| `npm run build` | Build the static production site into `dist/` |
| `npm run preview` | Serve the built site locally under `/tv-series-catalog/` |

## API Integration

The browser calls `GET https://api.tvmaze.com/shows` directly, without an API key. The app loads the first page, which can contain up to 250 records. Search filters those records by title, and the details dialog reuses their data without issuing another request. The catalog offers a retry action if loading fails. [TVmaze show index documentation](https://www.tvmaze.com/api#show-index)

## Accessibility and UX

The catalog provides a labeled search field, visible keyboard focus, and status announcements for loading, results, and errors. The native details dialog starts focus on its close button, keeps keyboard focus inside while open, supports Escape, and returns focus to the originating card. Animations respect reduced-motion preferences where applied. The layout adapts to narrow screens and provides fallbacks for unavailable posters and metadata.

## Testing and Code Quality

The deployment workflow runs ESLint and a fresh production build after installing the locked dependencies. Browser regression checks cover catalog cards, title search, theme persistence, the details dialog, and asset loading under the GitHub Pages path.

## AI-Assisted Development Workflow

OpenAI Codex assisted with planning, implementation, and verification. The project notes record the prompt, proposed plan, review feedback, follow-up changes, and browser checks for each of the four features. This documents how AI-assisted implementation was refined through review and verification.

## Deployment

The [GitHub Actions workflow](.github/workflows/deploy.yml) runs on pushes to `main` and can be dispatched manually from `main`. It installs dependencies with Node.js 24, runs lint and build, and deploys only `dist/` to the `github-pages` environment. The Pages publishing source is **GitHub Actions**.

To reproduce the production path locally, run `npm run build` and then `npm run preview`. Open the preview URL at `/tv-series-catalog/`.

## Project Documentation

[NOTES.md](NOTES.md) contains the feature requirements, implementation plans, code review notes, and browser verification records.

## Author

Oleksandr Vysitskyi · [GitHub](https://github.com/Oleksandr1301)

## Data Attribution

Series metadata and poster URLs are provided by [TVmaze](https://www.tvmaze.com/). TVmaze licenses use of its API under CC BY-SA. [TVmaze API licensing terms](https://www.tvmaze.com/api#licensing)
