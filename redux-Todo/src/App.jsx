import AddTodo from '../components/AddTodo'
import Todos from '../components/Todos'

function App() {
  return (
    <div className="min-h-screen bg-slate-500 flex flex-col items-center py-10">
      <h1 className="text-4xl font-bold text-white mb-6">📝 TODO App</h1>
      <div className="w-full max-w-md space-y-6">
        <AddTodo />
        <Todos />
      </div>
    </div>
  )
}

export default App
