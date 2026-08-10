import { useState , useEffect} from 'react'
import axios from 'axios';

function App() {
  const [jokes, setjokes] = useState([])

  useEffect(() => {
    axios.get('api/jokes')
      .then((responce) => {
        setjokes(responce.data)
      })
      .catch((Error) => {
        console.log(Error)
      })
  })


  return (
    <div className="min-h-screen bg-neutral-900 text-white flex flex-col items-center py-10">
      <h1 className="text-4xl font-bold mb-4">Counter</h1>
      <h2 className="text-xl mb-6">Jokes: {jokes.length}</h2>

      <div className="space-y-4 w-3/4">
        {jokes.map((joke, index) => (
          <div
            key={index}
            className="bg-gray-800 rounded-lg p-4 shadow-md hover:scale-105 transition-transform"
          >
            <h3 className="text-lg font-semibold text-amber-300">{joke.title}</h3>
            <p className="text-gray-200">{joke.content}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
