function SearchBar({ CountrySearch }) {
    return (
        <div className="flex w-full max-w-lg items-center rounded-full border border-slate-200 bg-white px-4 py-3 shadow-md focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:focus-within:border-sky-500 dark:focus-within:ring-sky-900">
            <span className="text-slate-400" aria-hidden="true">🔍︎</span>
            <input
                type="text"
                placeholder="Search for a Country..."
                onChange={CountrySearch}
                className="ml-3 w-full bg-transparent text-slate-800 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-400"
            />
        </div>
    )
}

export default SearchBar