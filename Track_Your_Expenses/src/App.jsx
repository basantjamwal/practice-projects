import { useEffect, useState } from 'react'
import Header from './components/Header/Header'
import Home from './components/Pages/Home'

function App() {
  const [isDark, setIsDark] = useState(
    () => window.localStorage.getItem('dark') === 'true',
  )

  useEffect(() => {
    window.localStorage.setItem('dark', String(isDark))
  }, [isDark])

  return (
    <div className={isDark ? 'dark min-h-screen bg-slate-900 text-white' : 'min-h-screen bg-white text-slate-900'}>
      <Header isDark={isDark} setIsDark={setIsDark} />
      <Home />
    </div>
  )
}

export default App
