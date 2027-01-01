import { useState } from "react"
import Form from "../Form"
import Table from "../Table"
import useLocalStorage from "../hooks/useLocalStorage"

function Home() {
    const [expenses, setExpenses] = useLocalStorage()
    const [editRowId, setEditRowId] = useState("")
    const [formData, setFormData] = useState({
        title: "",
        category: "",
        price: "",
    })
    const categories = ["Electronics", "Clothing", "Books", "Grocery"]

    return (
        <main className="flex min-h-[calc(100vh-4.5rem)] flex-col gap-6 p-4 md:flex-row md:items-start md:justify-center md:p-8 dark:bg-slate-900">
            <section className="w-full md:w-1/3">
                <Form
                    categories={categories}
                    setExpenses={setExpenses}
                    formData={formData}
                    setFormData={setFormData}
                    editRowId={editRowId}
                    setEditRowId={setEditRowId}
                />
            </section>
            <section className="w-full overflow-x-auto md:w-2/3">
                <Table
                    categories={categories}
                    expenses={expenses}
                    setExpenses={setExpenses}
                    setFormData={setFormData}
                    setEditRowId={setEditRowId}
                />
            </section>
        </main>
    )
}

export default Home
