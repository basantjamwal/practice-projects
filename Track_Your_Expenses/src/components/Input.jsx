function Input({ label, type = "text", placeholder, options, value, onChange, required }) {
    const name = label.toLowerCase()

    return (
        <div className="mb-4 flex flex-col gap-1">
            <label htmlFor={name} className="text-sm font-medium">
                {label}
            </label>
            {options ? (
                <select
                    id={name}
                    className="rounded border border-slate-400 p-2 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                    name={name}
                    value={value}
                    onChange={onChange}
                    required={required}
                >
                    <option value="" hidden>
                        Select Category
                    </option>
                    {options.map((option) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}
                </select>
            ) : (
                <input
                    id={name}
                    className="rounded border border-slate-400 p-2 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                    type={type}
                    placeholder={placeholder}
                    name={name}
                    value={value}
                    onChange={onChange}
                    required={required}
                />
            )}
        </div>
    )
}

export default Input
