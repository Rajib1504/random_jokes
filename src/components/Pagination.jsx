/** Smart pagination with ellipsis */
function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const buildRange = () => {
    const delta = 2;
    const range = [];
    for (let i = Math.max(2, page - delta); i <= Math.min(totalPages - 1, page + delta); i++) {
      range.push(i);
    }
    if (page - delta > 2) range.unshift("...");
    if (page + delta < totalPages - 1) range.push("...");
    range.unshift(1);
    if (totalPages > 1) range.push(totalPages);
    return range;
  };

  const btnBase =
    "inline-flex items-center justify-center h-8 min-w-8 px-2.5 rounded-lg text-xs font-medium border transition-colors duration-150 disabled:opacity-30 disabled:cursor-not-allowed";
  const btnIdle   = "bg-white border-stone-200 text-stone-600 hover:border-teal-400 hover:text-teal-700 hover:bg-teal-50";
  const btnActive = "bg-teal-600 border-teal-600 text-white";

  return (
    <nav className="flex items-center justify-center gap-1.5 flex-wrap" aria-label="Pagination">
      {/* Prev */}
      <button
        id="pg-prev"
        className={`${btnBase} ${btnIdle}`}
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
      >
        ← Prev
      </button>

      {buildRange().map((p, i) =>
        p === "..." ? (
          <span key={`e${i}`} className="px-1 text-xs text-stone-400 select-none">…</span>
        ) : (
          <button
            key={p}
            id={`pg-${p}`}
            className={`${btnBase} ${p === page ? btnActive : btnIdle}`}
            onClick={() => onPageChange(p)}
            aria-label={`Page ${p}`}
            aria-current={p === page ? "page" : undefined}
          >
            {p}
          </button>
        )
      )}

      {/* Next */}
      <button
        id="pg-next"
        className={`${btnBase} ${btnIdle}`}
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        aria-label="Next page"
      >
        Next →
      </button>
    </nav>
  );
}

export default Pagination;
