export default function CardLoading() {
    return (
        <div className="w-64 overflow-hidden rounded-2xl bg-white shadow-md dark:bg-slate-800">
            <div className="h-40 w-full animate-pulse bg-slate-200 dark:bg-slate-700" />

            <div className="space-y-4 px-5 py-5 animate-pulse">
                <div className="h-5 w-3/4 rounded-md bg-slate-200 dark:bg-slate-600" />

                <div className="flex items-center gap-2">
                    <div className="h-3 w-20 rounded bg-slate-200 dark:bg-slate-600" />
                    <div className="h-3 w-16 rounded bg-slate-100 dark:bg-slate-700" />
                </div>

                <div className="flex items-center gap-2">
                    <div className="h-3 w-14 rounded bg-slate-200 dark:bg-slate-600" />
                    <div className="h-3 w-20 rounded bg-slate-100 dark:bg-slate-700" />
                </div>

                <div className="flex items-center gap-2">
                    <div className="h-3 w-14 rounded bg-slate-200 dark:bg-slate-600" />
                    <div className="h-3 w-24 rounded bg-slate-100 dark:bg-slate-700" />
                </div>
            </div>
        </div>
    );
}