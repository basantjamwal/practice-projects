import React from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../Feature/Todo/TodoSlice'

function AddTodo() {
  const [input, setInput] = React.useState('')
  const dispatch = useDispatch()

  const addTodoHandler = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    dispatch(addTodo(input))
    setInput('')
  }

  return (
    <form
      onSubmit={addTodoHandler}
      className="flex justify-center mt-8"
    >
      <div className="flex items-center w-full max-w-md bg-gray-800 rounded-lg p-2">
        <input
          type="text"
          className="flex-1 bg-gray-800 text-gray-100 rounded-lg 
                     outline-none px-3 py-2"
          placeholder="Enter a Todo..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          className="ml-2 bg-indigo-500 hover:bg-indigo-600 
                     text-white rounded-lg px-4 py-2"
        >
          Add
        </button>
      </div>
    </form>
  )
}

export default AddTodo
