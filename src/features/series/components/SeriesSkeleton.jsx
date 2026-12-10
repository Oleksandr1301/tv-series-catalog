export default function SeriesSkeleton() {
  return (
    <div className="series-grid motion-safe:animate-pulse" aria-hidden="true">
      {Array.from({ length: 10 }, (_, index) => (
        <div key={index} className="overflow-hidden rounded-2xl border border-line bg-surface">
          <div className="aspect-[2/3] bg-accent-soft" />
          <div className="space-y-2 p-4">
            <div className="h-5 w-4/5 rounded bg-line" />
            <div className="h-4 w-1/3 rounded bg-line" />
            <div className="h-4 w-2/3 rounded bg-line" />
          </div>
        </div>
      ))}
    </div>
  )
}
