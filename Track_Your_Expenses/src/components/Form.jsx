import { useState } from "react"
import Input from "./Input"

function Form({ setExpenses }) {
    const [Expense, setExpense] = useState({
        title: "",
        category: "",
        price: "",
    })

    const handleSubmit = (e) => {
        const { name, value } = e.target
        setExpense((prev) => ({ ...prev, [name]: value }))
    }

    function SubmitHandler(e) {
        e.preventDefault()

        const exp = {
            id: crypto.randomUUID(),
            ...Expense,
        }

        setExpenses(
            (prev) => [...prev, exp]
        )

        setExpense({
            title: "",
            category: "",
            price: "",
        })
    }

    return (
        <form
            className="mt-10 px-4"
            onSubmit={SubmitHandler}
        >
            <Input
                label="Title"
                placeholder="Enter Product Name"
                value={Expense.title}
                onChange={handleSubmit}
                required
            />
            <Input
                label="Category"
                options={["Electronics", "Clothing", "Books", "Grocery"]}
                value={Expense.category}
                onChange={handleSubmit}
                required
            />
            <Input
                label="Price"
                type="number"
                placeholder="Enter Price"
                value={Expense.price}
                onChange={handleSubmit}
                required
            />
            <button
                type="submit"
                className="bg-blue-500 text-white py-1 px-2 rounded-md"
            >
                Add Product
            </button>
        </form>
    )
}

export default Form
