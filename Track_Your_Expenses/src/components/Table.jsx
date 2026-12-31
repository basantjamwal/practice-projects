import { useState } from "react"
import ContextMenu from "./ContextMenu"

function Table({
    categories,
    expenses,
    setExpenses,
    setFormData,
    setEditRowId,
}) {
    const [filter, setFilter] = useState("")
    const [selectedRowId, setSelectedRowId] = useState(null)
    const [menuPosition, setMenuPosition] = useState({})

    const filteredExpenses = expenses.filter(
        (expense) => !filter || expense.category === filter,
    )

    const totalAmount = filteredExpenses.reduce(
        (total, expense) => total + Number(expense.price),
        0,
    )

    const resetMenuPosition = () => {
        setMenuPosition({})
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
                        <th className="border border-gray-400 p-2 dark:border-slate-600">Price</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredExpenses.map(({ title, category, price, id }) => (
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
            </table>
        </>
    )
}

export default Table;