import { useState } from 'react'
 

function App() {
  const [color , setColor ] = useState("olive");

  return (
    <div className="w-full h-screen duration-200"
    style={{backgroundColor : color}} >

      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white rounded-3xl px-3 py-2">
          <button onClick = {()=> setColor("Red")} className='outline-none rounded-xl text-amber-50 px-4 shadow-lg' style={{backgroundColor : "red"}}>Red</button>
          <button onClick = {()=> setColor("Green")} className='outline-none rounded-xl text-amber-50 px-4 shadow-lg' style={{backgroundColor : "Green"}}>Green</button>
          <button onClick = {()=> setColor("Blue")} className='outline-none rounded-xl text-amber-50 px-4 shadow-lg' style={{backgroundColor : "Blue"}}>Blue</button>
          <button onClick = {()=> setColor("Yellow")} className='outline-none rounded-xl text-amber-50 px-4 shadow-lg' style={{backgroundColor : "Yellow"}}>Yellow</button>
          <button onClick = {()=> setColor("Orange")} className='outline-none rounded-xl text-amber-50 px-4 shadow-lg' style={{backgroundColor : "Orange"}}>Orange</button>
        </div>
      </div>
    </div>
  )
}

export default App
