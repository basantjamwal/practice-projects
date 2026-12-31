import Input from "./Input"

function Form({
    categories,
    setExpenses,
    formData,
    setFormData,
    editRowId,
    setEditRowId,
}) {
    const clearFormData = () => {
        setFormData({
            title: "",
            category: "",
            price: "",
        })
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((previousExpense) => ({ ...previousExpense, [name]: value }))
    }

    function handleSubmit(event) {
        event.preventDefault()

        if (editRowId) {
            setExpenses((previousExpenses) =>
                previousExpenses.map((expense) =>
                    expense.id === editRowId ? { ...formData, id: editRowId } : expense,
                ),
            )
            setEditRowId("")
            clearFormData()
            return
        }

        const newExpense = {
            id: crypto.randomUUID(),
            ...formData,
        }

        setExpenses((previousExpenses) => [...previousExpenses, newExpense])

        clearFormData()
    }

    return (
        <form className="mt-10 px-4" onSubmit={handleSubmit}>
            <Input
                label="Title"
                placeholder="Enter Product Name"
                value={formData.title}
                onChange={handleChange}
                required
            />
            <Input
                label="Category"
                options={categories}
                value={formData.category}
                onChange={handleChange}
                required
            />
            <Input
                label="Price"
                type="number"
                placeholder="Enter Price"
                value={formData.price}
                onChange={handleChange}
                required
            />
            <button
                type="submit"
                className={`${editRowId ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"} w-full rounded-md px-4 py-2 font-medium text-white transition focus:outline-none focus:ring-2 focus:ring-offset-2 ${editRowId ? "focus:ring-green-500" : "focus:ring-blue-500"}`}
            >
                {editRowId ? "Save" : "Add Product"}
            </button>
        </form>
    )
}

export default Form
