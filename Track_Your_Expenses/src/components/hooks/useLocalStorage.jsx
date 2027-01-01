import { useEffect, useState } from "react"

function useLocalStorage() {
    const [expenses, setExpenses] = useState(() =>
        JSON.parse(localStorage.getItem("expense")) || []
    )

    useEffect(() => {
        localStorage.setItem("expense", JSON.stringify(expenses))
    }, [expenses])

    return ([
        expenses,
        setExpenses,
    ])
}

export default useLocalStorage