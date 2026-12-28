export default function SelectMenu({ RegionFilter }) {
    return (
        <select
            className="rounded-xl bg-white px-4 py-3 text-slate-800 shadow-md dark:bg-slate-800 dark:text-slate-100"
            aria-label="Filter countries by region"
            onChange={RegionFilter}
        >
            <option hidden="" value="">Filter by Region</option>
            <option value="Africa">Africa</option>
            <option value="America">America</option>
            <option value="Asia">Asia</option>
            <option value="Europe">Europe</option>
            <option value="Oceania">Oceania</option>
        </ select>

    )
}