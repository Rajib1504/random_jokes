/**
 * Spotlight — hero banner showing a single random joke with a shuffle button.
 */
function Spotlight({ joke, loading, shuffling, onShuffle }) {
  if (loading) {
    return (
      <div className="bg-teal-600 text-white rounded-2xl p-8 mb-8 animate-pulse">
        <div className="h-4 w-24 bg-white/30 rounded mb-4" />
        <div className="h-5 w-full bg-white/30 rounded mb-2" />
        <div className="h-5 w-3/4 bg-white/30 rounded mb-6" />
        <div className="h-9 w-36 bg-white/30 rounded-full" />
      </div>
    );
  }

  if (!joke) return null;

  return (
    <div className="relative bg-teal-600 text-white rounded-2xl p-8 mb-8 overflow-hidden">
      {/* Decorative blob */}
      <div className="absolute -top-8 -right-8 w-40 h-40 bg-white/5 rounded-full pointer-events-none" />
      <div className="absolute -bottom-10 -left-6 w-32 h-32 bg-white/5 rounded-full pointer-events-none" />

      {/* Label */}
      <p className="text-teal-200 text-xs font-semibold uppercase tracking-widest mb-3">
        ✨ Random Joke
      </p>

      {/* Content */}
      <blockquote className="text-lg font-medium leading-relaxed mb-6 relative z-10 max-w-xl">
        "{joke.content}"
      </blockquote>

      {/* Footer row */}
      <div className="flex items-center gap-4 flex-wrap">
        <button
          id="shuffle-btn"
          onClick={onShuffle}
          disabled={shuffling}
          className="inline-flex items-center gap-2 bg-white text-teal-700 font-semibold text-sm px-5 py-2 rounded-full hover:bg-teal-50 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <span className={shuffling ? "animate-spin inline-block" : ""}>🔀</span>
          {shuffling ? "Shuffling…" : "Next Joke"}
        </button>

        <span className="text-teal-300 text-xs">#{joke.id}</span>

        {joke.categories?.map((cat) => (
          <span key={cat} className="text-xs bg-white/10 text-white/80 px-2.5 py-0.5 rounded-full capitalize border border-white/20">
            {cat}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Spotlight;
