import { useEffect, useState } from "react";

export default function useCountries() {
    const [countries, setCountries] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch("https://countries.dev/countries")
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Unable to load countries.");
                }

                return res.json();
            })
            .then((data) => setCountries(data))
            .catch((fetchError) => setError(fetchError))
            .finally(() => setIsLoading(false));
    }, []);

    return { countries, isLoading, error };
}
