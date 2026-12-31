import { useState } from "react"
import Form from "../Form"
import Table from "../Table"


function Home() {
    const [expenses, setExpenses] = useState([])
    const options = ["Electronics", "Clothing", "Books", "Grocery"] ;

    return (
        <main className="flex min-h-[calc(100vh-4.5rem)] flex-col gap-6 p-4 md:flex-row md:items-start md:justify-center md:p-8 dark:bg-slate-900">
            <section className="w-full md:w-1/3">
                <Form setExpenses={setExpenses} options={options} />
            </section>
            <section className="w-full overflow-x-auto md:w-2/3">
                <Table expenses={expenses} options={options} />
            </section>
        </main>
    )
}

export default Home
