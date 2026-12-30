export default function CountryDetailsLoading() {
    return (
        <main
            className="flex min-h-[70vh] items-center justify-center px-4 py-8"
            role="status"
            aria-label="Loading country details"
            aria-busy="true"
        >
            <span className="sr-only">Loading country details...</span>
            <div className="mx-auto w-full max-w-6xl" aria-hidden="true">
                <div className="mb-4 h-10 w-24 animate-pulse rounded-lg bg-slate-200 motion-reduce:animate-none dark:bg-slate-700" />
                <div className="flex w-full animate-pulse flex-col items-center justify-center gap-10 rounded-2xl bg-slate-200 px-6 py-10 md:flex-row motion-reduce:animate-none dark:bg-slate-800">
                    <div className="w-full md:w-1/2">
                        <div className="h-72 w-full rounded-xl bg-white p-4 shadow-sm dark:bg-slate-700">
                            <div className="h-full w-full rounded-lg bg-slate-200 dark:bg-slate-600" />
                        </div>
                    </div>

                    <div className="w-full space-y-5 md:w-1/2">
                        <div className="h-10 w-3/4 rounded-md bg-slate-300 dark:bg-slate-600" />
                        <div className="space-y-4">
                            <div className="h-5 w-5/6 rounded bg-slate-100 dark:bg-slate-700" />
                            <div className="h-5 w-2/3 rounded bg-slate-100 dark:bg-slate-700" />
                            <div className="h-5 w-3/4 rounded bg-slate-100 dark:bg-slate-700" />
                            <div className="h-5 w-1/2 rounded bg-slate-100 dark:bg-slate-700" />
                        </div>
                        <div className="space-y-3 border-t border-sky-300 pt-5 dark:border-slate-600">
                            <div className="h-6 w-48 rounded bg-slate-300 dark:bg-slate-600" />
                            <div className="flex flex-wrap gap-2">
                                <div className="h-9 w-28 rounded-full bg-slate-100 dark:bg-slate-700" />
                                <div className="h-9 w-32 rounded-full bg-slate-100 dark:bg-slate-700" />
                                <div className="h-9 w-24 rounded-full bg-slate-100 dark:bg-slate-700" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}
