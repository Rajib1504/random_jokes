/**
 * JokeItem — a single row in the vertical numbered feed.
 * Layout: [number badge] | [content + category tags]
 */
function JokeItem({ joke, index, page, limit }) {
  const { id, content, categories = [] } = joke;
  const globalNum = (page - 1) * limit + index + 1;
  const isExplicit = categories.includes("explicit");

  return (
    <article
      id={`joke-${id}`}
      className="flex gap-4 py-5 border-b border-stone-100 last:border-0 group"
    >
      {/* Number badge */}
      <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-stone-100 group-hover:bg-teal-100 group-hover:text-teal-700 text-stone-400 text-xs font-bold flex items-center justify-center transition-colors duration-150 mt-0.5">
        {globalNum}
      </div>

      {/* Content column */}
      <div className="flex-1 min-w-0">
        <p className="text-stone-800 text-sm leading-relaxed">{content}</p>

        {/* Tags row */}
        <div className="flex items-center gap-2 mt-2.5 flex-wrap">
          {categories.length > 0 ? (
            categories.map((cat) => (
              <span
                key={cat}
                className={`text-[11px] font-medium px-2 py-0.5 rounded-full capitalize border ${
                  cat === "explicit"
                    ? "bg-red-50 text-red-500 border-red-200"
                    : "bg-stone-100 text-stone-500 border-stone-200"
                }`}
              >
                {cat}
              </span>
            ))
          ) : (
            <span className="text-[11px] text-stone-400 italic">general</span>
          )}

          {/* ID chip far right */}
          <span className="ml-auto text-[10px] text-stone-300 font-mono">#{id}</span>
        </div>
      </div>
    </article>
  );
}

export default JokeItem;
