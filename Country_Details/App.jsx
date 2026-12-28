import { useEffect, useState } from "react";
import { Outlet } from "react-router";
import Header from "./components/Header/Header";
import useCountries from "./components/Data/FetchData";

const App = () => {
    const countriesData = useCountries()
    const [isDarkMode, setIsDarkMode] = useState(
        () => window.localStorage.getItem("isDarkMode") === "true"
    )

    useEffect(() => {
        window.localStorage.setItem("isDarkMode", String(isDarkMode))
    }, [isDarkMode])

    return (
        <div className={isDarkMode ? "dark" : ""}>
            <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
                <Header
                    isDarkMode={isDarkMode}
                    onToggleTheme={() => setIsDarkMode((darkMode) => !darkMode)}
                />
                <Outlet context={countriesData} />
            </div>
        </div>
    )
}

export default App;