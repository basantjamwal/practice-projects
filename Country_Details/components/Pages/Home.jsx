import CardContainer from "../CardContainer";
import SearchBar from "../SearchBar";
import SelectMenu from "../SelectMenu";
import { useState } from "react";


function Home() {
    const [query, setQuery] = useState("")
    const [Region, setRegion] = useState("")
    return (
        <>
            <main className="flex flex-wrap items-center justify-center gap-4 px-4 py-6">
                <SearchBar CountrySearch={(e) => setQuery(e.target.value.toLowerCase())} />
                <SelectMenu RegionFilter={(e) => setRegion(e.target.value)} />
            </main>
            <CardContainer CountrySelect={query} RegionSelect={Region} />
        </>
    )
}

export default Home