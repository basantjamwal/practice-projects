import { useState, useRef, useCallback, useEffect } from 'react'

function App() {
  let [password, setPassword] = useState("");
  const [isNumber, setIsNumber] = useState(false);
  const [ischar, setIsChar] = useState(false);
  const [length, setLength] = useState(8);


  const passRef = useRef(null);

  const CopyToClipBoard = useCallback(() => {
    passRef.current?.select()
    passRef.current?.setSelectionRange(0, password.length)
    window.navigator.clipboard.writeText(password)
  }, [password])

  let changePass = useCallback(() => {
    let alp = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (ischar) alp += "!@#$%^&*()-=[];',./|?><:|{}+_"
    if (isNumber) alp += "1234567890 "

    let string = "";
    for (let i = 0; i < length; i++) {
      let randAlp = alp[Math.floor(Math.random() * alp.length)];
      string += randAlp;
    }

    setPassword(string);
  }
    , [length, isNumber, ischar, setPassword]);

  useEffect(() => {
    changePass()
  }, [length, ischar, isNumber, changePass])


  return (
    <div className='bg-slate-500 w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-orange-500'>
      <h1 className='my-3 text-center font-extrabold '>Password Generator</h1>
      <div className='flex shadow-md rounded-lg overflow-hidden mb-4'>
        <input type="text"
          value={password}
          className='outline-none w-full py-1 px-3'
          placeholder='Password'
          ref={passRef}
          readOnly
        />
        <button className='bg-blue-700 text-white px-3 py-0.5 shrink-0 outline-none'
          onClick={CopyToClipBoard}>
          Copy</button>
      </div>
      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input type="range"
            min={6}
            max={100}
            value={length}
            className='cursor-pointer'
            onChange={(e) => { setLength(e.target.value) }}
          />
          <label >length : {length}</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input type='checkbox'
            className='cursor-pointer'
            defaultChecked={isNumber}
            id="numberinput"
            onChange={() => {
              setIsNumber((prev) => !prev)
            }}
          />
          <label htmlFor='numberinput'>Number</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input type='checkbox'
            className='cursor-pointer'
            defaultChecked={ischar}
            id="characterinput"
            onChange={() => {
              setIsChar((prev) => !prev)
            }}
          />
          <label htmlFor='characterinput'>Character</label>
        </div>
      </div>
    </div>
  )
}

export default App
