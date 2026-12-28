import { Link } from "react-router"

function Card({ country }) {
    const { name, population, region, capital, flags } = country
    const flagsUrl = flags?.svg

    return (
        <Link to={`/${country.name}`}
            className="w-64 overflow-hidden rounded-2xl bg-white shadow-md transition-colors dark:bg-slate-800">
            {flagsUrl ? (
                <img
                    className="h-40 w-full bg-white object-contain p-4 dark:bg-slate-700"
                    src={flagsUrl}
                    alt={`${name} coat of arms`}
                />
            ) : (
                <div className="h-40 bg-slate-100 dark:bg-slate-700" aria-hidden="true" />
            )}

            <div className="space-y-2 px-5 py-4">
                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">{name}</h2>
                <p><strong>Population:</strong> {population.toLocaleString()}</p>
                <p><strong>Region:</strong> {region}</p>
                <p><strong>Capital:</strong> {capital}</p>
            </div>
        </Link>
    )
}

export default Card