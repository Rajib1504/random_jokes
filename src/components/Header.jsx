/** App header — clean light bar with counter badge */
function Header({ totalItems }) {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-stone-200">
      <div className="max-w-3xl mx-auto px-5 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <span className="text-2xl select-none" aria-hidden="true">🤣</span>
          <span className="font-black text-stone-900 text-xl tracking-tight">
            Joke<span className="text-teal-500">Feed</span>
          </span>
        </div>

        {/* Counter pill */}
        {totalItems > 0 && (
          <span className="text-xs font-medium bg-teal-50 text-teal-700 border border-teal-200 px-3 py-1 rounded-full">
            {totalItems.toLocaleString()} jokes
          </span>
        )}
      </div>
    </header>
  );
}

export default Header;
