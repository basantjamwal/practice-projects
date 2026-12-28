import Card from './Card'
import CardLoading from './Loading/CardLoading'
import { useOutletContext } from "react-router"

function CardContainer({ CountrySelect, RegionSelect }) {
    const { countries, isLoading, error } = useOutletContext()

    const filteredCountries = countries
        .filter((country) =>
            country.region?.toLowerCase().includes(RegionSelect.toLowerCase())
        )
        .filter((country) =>
            country.name?.toLowerCase().includes(CountrySelect)
        )

    if (isLoading) {
        return (
            <div className="flex flex-wrap items-center justify-center gap-4 px-4 pb-8">
                {Array.from({ length: 30 }).map((_, index) => (
                    <CardLoading key={index} />
                ))}
            </div>
        )
    }

    if (error) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center px-4">
                <p className="text-xl text-red-600">Unable to load country details. Please try again.</p>
            </div>
        )
    }

    return (
        <div className="flex flex-wrap items-center justify-center gap-4 px-4 pb-8">
            {filteredCountries.map((country) => (
                <Card
                    key={country.name}
                    country={country}
                />
            ))}
        </div>
    )
}

export default CardContainer