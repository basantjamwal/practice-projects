import Input from "./Input"

function Form({ setExpenses }) {

    function SubmitHandler(e) {
        e.preventDefault()
        const formData = new FormData(e.target)
        const data = {}
        for (const [key, value] of formData.entries()) {
            data[key] = value
        }

        setExpenses(
            (prev) => [...prev , {
                id: crypto.randomUUID(),
                ...data
            }]
        )

        e.target.reset()
    }

    return (
        <form
            className="mt-10 px-4"
            onSubmit={SubmitHandler}
        >
            <Input
                label="Title"
                placeholder="Enter Product Name"
            />
            <Input
                label="Category"
                options={["Electronics", "Clothing", "Books", "Grocery"]}
            />
            <Input
                label="Price"
                type="number"
                placeholder="Enter Price"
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
