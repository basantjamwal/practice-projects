import { useState } from "react";

function Table({ expenses, options }) {
    const [filter, setFilter] = useState("")

    const filteredExpenses = expenses.filter(
        (expense) => !filter || expense.category === filter,
    )

    const totalAmount = filteredExpenses.reduce(
        (total, expense) => total + Number(expense.price),
        0,
    )

    return (
        <table className="w-full border-collapse border border-gray-400 dark:border-slate-600 dark:text-white">
            <thead>
                <tr>
                    <th className="border border-gray-400 p-2 dark:border-slate-600">Title</th>
                    <th className="border border-gray-400 dark:border-slate-600">
                        <select
                            aria-label="Filter expenses by category"
                            className="block h-full w-full min-h-10 border-0 bg-transparent px-2 py-2 font-medium outline-none dark:bg-slate-800"
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                        >
                            <option value="">All categories</option>
                            {options.map((option) => (
                                <option key={option} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                    </th>
                    <th className="border border-gray-400 p-2 dark:border-slate-600">Price</th>
                </tr>
            </thead>
            <tbody>
                {filteredExpenses.map((expense) => (
                    <tr key={expense.id}>
                        <td className="border border-gray-400 p-2 dark:border-slate-600">{expense.title}</td>
                        <td className="border border-gray-400 p-2 dark:border-slate-600">{expense.category}</td>
                        <td className="border border-gray-400 p-2 dark:border-slate-600">₹{expense.price}</td>
                    </tr>
                ))}

            </tbody>
            <tfoot>
                <tr>
                    <td className="border border-gray-400 p-2 dark:border-slate-600">Amount</td>
                    <td className="border border-gray-400 p-2 dark:border-slate-600"></td>
                    <td className="border border-gray-400 p-2 dark:border-slate-600">₹{totalAmount}</td>
                </tr>
            </tfoot>
        </table>
    );
}

export default Table;