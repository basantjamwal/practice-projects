function ContextMenu({
    setFormData,
    position,
    resetPosition,
    rowId,
    expenses,
    setExpenses,
    setEditRowId,
}) {
    if (Object.keys(position).length === 0) {
        return null
    }

    return (
        <div
            className="fixed z-50 w-24 rounded bg-white py-1 text-sm shadow dark:bg-slate-800"
            style={{ top: position.y + 40, left: position.x }}
        >
            <button
                type="button"
                className="block w-full px-3 py-1.5 text-left hover:bg-slate-100 dark:hover:bg-slate-700"
                onClick={() => {
                    const selectedExpense = expenses.find((expense) => expense.id === rowId)
                    setFormData({ ...selectedExpense })
                    setEditRowId(rowId)
                    resetPosition()
                }}
            >
                Edit
            </button>
            <button
                type="button"
                className="block w-full px-3 py-1.5 text-left text-red-600 hover:bg-slate-100 dark:text-red-400 dark:hover:bg-slate-700"
                onClick={() => {
                    setExpenses((previousExpenses) =>
                        previousExpenses.filter((expense) => expense.id !== rowId),
                    )
                    resetPosition()
                }}
            >
                Delete
            </button>
        </div>
    )
}

export default ContextMenu