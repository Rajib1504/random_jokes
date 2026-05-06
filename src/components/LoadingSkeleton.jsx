/** Skeleton rows for the loading state */
function LoadingSkeleton({ count = 8 }) {
  return (
    <div aria-busy="true" aria-label="Loading jokes">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex gap-4 py-5 border-b border-stone-100 last:border-0 animate-pulse">
          {/* Number badge skeleton */}
          <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-stone-100" />
          {/* Content skeleton */}
          <div className="flex-1 space-y-2 pt-1">
            <div className="h-3.5 bg-stone-100 rounded w-full" />
            <div className="h-3.5 bg-stone-100 rounded w-4/5" />
            <div className="h-3.5 bg-stone-100 rounded w-3/5" />
            <div className="flex gap-2 pt-1">
              <div className="h-4 w-16 bg-stone-100 rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default LoadingSkeleton;
