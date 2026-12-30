function Table({ expenses }) {
    const totalAmount = expenses.reduce(
        (total, expense) => total + Number(expense.price),
        0,
    )

    return (
        <table className="w-full border-collapse border border-gray-400 dark:border-slate-600 dark:text-white">
            <thead>
                <tr>
                    <th className="border border-gray-400 p-2 dark:border-slate-600">Title</th>
                    <th className="border border-gray-400 p-2 dark:border-slate-600">Category</th>
                    <th className="border border-gray-400 p-2 dark:border-slate-600">Price</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td className="border border-gray-400 p-2 dark:border-slate-600">Product 1</td>
                    <td className="border border-gray-400 p-2 dark:border-slate-600">Electronics</td>
                    <td className="border border-gray-400 p-2 dark:border-slate-600">₹100</td>
                </tr>
                {expenses.map((expense) => (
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