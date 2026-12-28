import { Link, useOutletContext, useParams } from "react-router"
import CountryDetailsLoading from "../Loading/CountryDetailsLoading"


function CountryDetails() {
    const Param = useParams()
    const { countries, isLoading, error } = useOutletContext()
    if (isLoading) {
        return <CountryDetailsLoading />
    }

    if (error) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center px-4">
                <p className="text-xl text-red-600">Unable to load country details. Please try again.</p>
            </div>
        )
    }

    const countryName = Param.country
    const selectedCountry = countries.find(
        (country) => country.name === countryName
    )

    if (!selectedCountry) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center px-4">
                <p className="text-xl text-red-600">Country not found.</p>
            </div>
        )
    }

    const bordersCode = selectedCountry.borders ?? []
    const borderingCountries = countries.filter((coun) => bordersCode.includes(coun.alpha3Code)).map((obj) => obj.name)

    return (
        <div className='flex min-h-[70vh] items-center justify-center px-4 py-8'>
            <div className='mx-auto w-full max-w-6xl'>
                <button
                    type="button"
                    onClick={() => window.history.back()}
                    className="mb-4 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                >
                    <span aria-hidden="true">&larr;</span>
                    Back
                </button>
                <div className='flex w-full flex-col items-center justify-center gap-10 rounded-2xl bg-slate-100 px-6 py-10 transition-colors md:flex-row dark:bg-slate-800'>
                    <div className='w-full md:w-1/2'>
                        <img
                            className='h-72 w-full rounded-xl bg-white object-contain p-4 shadow-sm dark:bg-slate-700'
                            src={selectedCountry.flags?.svg}
                            alt={`${selectedCountry.name} flag`} />
                    </div>

                    <div className='w-full md:w-1/2'>
                        <h1 className='mb-6 text-4xl font-bold text-slate-900 dark:text-slate-100'>{selectedCountry.name}</h1>

                        <div className='space-y-3 text-xl text-slate-800 dark:text-slate-200'>
                            <h2><strong>Population:</strong> {selectedCountry.population?.toLocaleString()}</h2>
                            <h2><strong>Region:</strong> {selectedCountry.region}</h2>
                            <h2><strong>Capital:</strong> {selectedCountry.capital}</h2>
                            <h2><strong>Code:</strong> {selectedCountry.alpha2Code}</h2>
                        </div>

                        <section
                            className='mt-7 border-t border-slate-900 pt-5 dark:border-slate-600'
                            aria-labelledby='bordering-countries-heading'
                        >
                            <h2
                                id='bordering-countries-heading'
                                className='mb-3 text-lg font-semibold text-slate-800 dark:text-slate-100'
                            >
                                Bordering countries
                            </h2>
                            {borderingCountries.length > 0 ? (
                                <ul className='flex flex-wrap gap-2'>
                                    {borderingCountries.map((country) => (
                                        <li key={country}>
                                            <Link
                                                to={`/${country}`}
                                                className='inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-sky-900 shadow-sm transition hover:bg-sky-50 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 dark:bg-slate-700 dark:text-sky-100 dark:hover:bg-slate-600'
                                            >
                                                {country}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className='inline-flex rounded-full bg-white/70 px-4 py-2 text-sm text-slate-600 dark:bg-slate-700 dark:text-slate-300'>
                                    No Data Found
                                </p>
                            )}
                        </section>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CountryDetails