import { useSelector, useDispatch } from 'react-redux'
import { removeTodo } from '../Feature/Todo/TodoSlice'

function Todos() {
    const todos = useSelector((state) => state.todos)
    const dispatch = useDispatch()

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Todos</h2>
            <ul className="space-y-3">
                {todos.map((todo) => (
                    <li
                        key={todo.id}
                        className="flex justify-between items-center bg-gray-100 px-4 py-2 rounded-md shadow-sm"
                    >
                        <span className="text-gray-700">{todo.text}</span>
                        <button
                            onClick={() => dispatch(removeTodo(todo.id))}
                            className="ml-4 px-3 py-1 text-sm font-medium text-white bg-red-500 hover:bg-red-600 rounded-md transition duration-200"
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Todos
