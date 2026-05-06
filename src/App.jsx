import "./index.css";
import useJokes from "./hooks/useJokes";
import Header from "./components/Header";
import Spotlight from "./components/Spotlight";
import JokeItem from "./components/JokeCard";
import LoadingSkeleton from "./components/LoadingSkeleton";
import Pagination from "./components/Pagination";

function App() {
  const {
    jokes, spotlight, loading, spotLoading, shuffling,
    error, page, limit, totalPages, totalItems,
    goToPage, changeLimit, shuffle, retry,
  } = useJokes(8);

  const start = (page - 1) * limit + 1;
  const end   = Math.min(page * limit, totalItems);

  return (
    <div className="min-h-dvh flex flex-col bg-stone-50 font-sans">
      <Header totalItems={totalItems} />

      <main className="flex-1 max-w-3xl w-full mx-auto px-5 py-8">
        {/* ── Hero intro ── */}
        <div className="mb-8">
          <h1 className="text-3xl font-black text-stone-900 tracking-tight mb-1">
            Daily Dose of 😂
          </h1>
          <p className="text-stone-500 text-sm">
            {totalItems > 0
              ? `${totalItems.toLocaleString()} jokes fetched from FreeAPI — browse, laugh, repeat.`
              : "Fetching jokes from the internet…"}
          </p>
        </div>

        {/* ── Spotlight ── */}
        <Spotlight
          joke={spotlight}
          loading={spotLoading}
          shuffling={shuffling}
          onShuffle={shuffle}
        />

        {/* ── List header ── */}
        <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
          <div>
            <h2 className="text-sm font-semibold text-stone-700">All Jokes</h2>
            {!loading && totalItems > 0 && (
              <p className="text-xs text-stone-400 mt-0.5" aria-live="polite">
                Showing {start}–{end} of {totalItems.toLocaleString()}
              </p>
            )}
          </div>

          {/* Per-page selector */}
          <div className="flex items-center gap-2 text-xs text-stone-500">
            <label htmlFor="per-page">Per page:</label>
            <select
              id="per-page"
              value={limit}
              onChange={(e) => changeLimit(e.target.value)}
              className="bg-white border border-stone-200 rounded-lg px-2.5 py-1.5 text-stone-700 text-xs outline-none cursor-pointer hover:border-teal-400 transition-colors"
            >
              {[5, 8, 10, 15, 20].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
        </div>

        {/* ── Joke list ── */}
        <div className="bg-white rounded-2xl border border-stone-200 px-5">
          {error ? (
            <div className="py-16 text-center flex flex-col items-center gap-3" role="alert">
              <span className="text-4xl">😵</span>
              <p className="text-stone-700 font-medium">Something went wrong</p>
              <p className="text-stone-400 text-sm">{error}</p>
              <button
                id="retry-btn"
                onClick={retry}
                className="mt-2 px-5 py-2 bg-teal-600 text-white text-sm font-semibold rounded-full hover:bg-teal-700 transition-colors"
              >
                Try Again
              </button>
            </div>
          ) : loading ? (
            <LoadingSkeleton count={limit} />
          ) : jokes.length === 0 ? (
            <p className="py-16 text-center text-stone-400 text-sm">
              No jokes found on this page.
            </p>
          ) : (
            <ol aria-label="Jokes list">
              {jokes.map((joke, i) => (
                <li key={joke.id}>
                  <JokeItem joke={joke} index={i} page={page} limit={limit} />
                </li>
              ))}
            </ol>
          )}
        </div>

        {/* ── Pagination ── */}
        {!error && !loading && totalPages > 1 && (
          <div className="mt-8 flex flex-col items-center gap-3">
            <Pagination page={page} totalPages={totalPages} onPageChange={goToPage} />
            <p className="text-xs text-stone-400">
              Page {page} of {totalPages}
            </p>
          </div>
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-stone-200 py-5 text-center text-xs text-stone-400">
        Powered by{" "}
        <a
          href="https://freeapi.app"
          target="_blank"
          rel="noopener noreferrer"
          className="text-teal-600 hover:text-teal-700 font-medium"
        >
          FreeAPI.app
        </a>{" "}
        · Built for Chai Code Cohort 2026
      </footer>
    </div>
  );
}

export default App;
