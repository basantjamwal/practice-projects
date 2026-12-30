function Header({ isDark, setIsDark }) {
    return (
        <header className={isDark ? "bg-slate-950 text-white" : "bg-blue-600 text-white"}>
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6">
                <h1 className="text-xl font-bold sm:text-2xl">Track Your Expenses</h1>
                <button
                    type="button"
                    onClick={() => setIsDark((dark) => !dark)}
                    className="rounded-lg bg-white/20 px-3 py-2 text-sm font-medium transition hover:bg-white/30"
                >
                    {isDark ? "Light Mode" : "Dark Mode"}
                </button>
            </div>
        </header>
    )
}

export default Header
