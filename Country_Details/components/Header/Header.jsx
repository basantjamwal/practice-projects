function Header({ isDarkMode, onToggleTheme }) {
  return (
    <header className="mx-auto w-full bg-amber-200 px-4 py-4 text-slate-900 transition-colors dark:bg-slate-800 dark:text-slate-100">
      <div className="mx-auto flex flex-wrap justify-between items-center">
        <h1 className="font-bold text-lg">Where do you want to explore?</h1>
        <button
          type="button"
          onClick={onToggleTheme}
          aria-pressed={isDarkMode}
          aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
          className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 font-semibold text-slate-800 shadow-sm transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
        >
          <span aria-hidden="true">{isDarkMode ? "🔅" : "☾"}</span>
          <span>{isDarkMode ? "Light mode" : "Dark mode"}</span>
        </button>
      </div>
    </header>
  )
}

export default Header