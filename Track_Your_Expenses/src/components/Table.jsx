import { useState } from "react"
import useLocalStorage from "./hooks/useLocalStorage"
import ContextMenu from "./ContextMenu"

function Table({
    categories,
    expenses,
    setExpenses,
    setFormData,
    setEditRowId,
}) {
    const [filter, setFilter] = useState("")
    const [sortOrder, setSortOrder] = useState("clear")
    const [selectedRowId, setSelectedRowId] = useState(null)
    const [menuPosition, setMenuPosition] = useState({})
 
    const [error , data , setData] = useLocalStorage();

    const filteredExpenses = expenses.filter(
        (expense) => !filter || expense.category === filter,
    )

    const displayedExpenses = [...filteredExpenses].sort((a, b) => {
        if (sortOrder === "low-to-high") return a.price - b.price
        if (sortOrder === "high-to-low") return b.price - a.price
        return 0
    })

    const totalAmount = filteredExpenses.reduce(
        (total, expense) => total + Number(expense.price),
        0,
    )

    const resetMenuPosition = () => {
        if (Object.keys(menuPosition) > 0) {
            setMenuPosition({})
        }
    }

    return (
        <>
            <ContextMenu
                setFormData={setFormData}
                position={menuPosition}
                resetPosition={resetMenuPosition}
                rowId={selectedRowId}
                expenses={expenses}
                setExpenses={setExpenses}
                setEditRowId={setEditRowId}
            />
            <table
                onClick={resetMenuPosition}
                className="w-full border-collapse border border-gray-400 dark:border-slate-600 dark:text-white"
            >
                <thead>
                    <tr>
                        <th className="border border-gray-400 p-2 dark:border-slate-600">Title</th>
                        <th className="border border-gray-400 dark:border-slate-600">
                            <select
                                className="block h-full w-full min-h-10 border-0 bg-transparent px-2 py-2 font-medium outline-none dark:bg-slate-800"
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                            >
                                <option value="">All categories</option>
                                {categories.map((category) => (
                                    <option key={category} value={category}>
                                        {category}
                                    </option>
                                ))}
                            </select>
                        </th>
                        <th className="border border-gray-400 p-0 dark:border-slate-600">
                            <div className="flex min-h-10 items-center px-2">
                                <select
                                    aria-label="Sort expenses by price"
                                    className="block h-full w-full border-0 bg-transparent font-medium outline-none dark:bg-slate-800"
                                    value={sortOrder}
                                    onChange={(e) => setSortOrder(e.target.value)}
                                >
                                    <option value="clear">Price: Clear</option>
                                    <option value="low-to-high">Price: Low to high</option>
                                    <option value="high-to-low">Price: High to low</option>
                                </select>
                            </div>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {displayedExpenses.map(({ title, category, price, id }) => (
                        <tr
                            id={id}
                            key={id}
                            className="cursor-pointer"
                            onContextMenu={(e) => {
                                e.preventDefault()
                                setSelectedRowId(id)
                                setMenuPosition({ x: e.clientX, y: e.clientY })
                            }}
                        >
                            <td className="border border-gray-400 p-2 dark:border-slate-600">{title}</td>
                            <td className="border border-gray-400 p-2 dark:border-slate-600">{category}</td>
                            <td className="border border-gray-400 p-2 dark:border-slate-600">₹{price}</td>
                        </tr>
                    ))}
                </tbody>
                <tfoot>
                    <tr>
                        <td className="border border-gray-400 p-2 dark:border-slate-600">Total Amount</td>
                        <td className="border border-gray-400 p-2 dark:border-slate-600"></td>
                        <td className="border border-gray-400 p-2 dark:border-slate-600">₹{totalAmount}</td>
                    </tr>
                </tfoot>
            </table >
        </>
    )
}

export default Table;