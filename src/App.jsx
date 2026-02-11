import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Sum from './Sum.jsx'
import Increment from './Increment.jsx'
import Calculator from './Calculator/index.jsx'
Increment
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
      
      
      <Calculator/>
    </>
  )
}

export default App
