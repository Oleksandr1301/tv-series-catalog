import SeriesCard from './SeriesCard.jsx'

export default function SeriesGrid({ shows, onSelect }) {
  return (
    <ul className="series-grid" role="list">
      {shows.map((show, index) => (
        <li key={show.id}>
          <SeriesCard show={show} eagerPoster={index < 5} onSelect={onSelect} />
        </li>
      ))}
    </ul>
  )
}
