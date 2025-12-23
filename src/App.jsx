import React from 'react'
import { useState } from 'react'

const App = () => {
  const [numb, setNumb] = useState(0)
  function increment(){
    setNumb(numb+1)
  }
  function decrement(){
    setNumb(numb-1)
  }
  function increment5(){
    setNumb(numb+5)
  }
  return (
    <div>

      <h1>{numb}</h1>
      <button onClick={increment} className='increment'>increment</button>
      <button onClick={decrement} className='decrement'>decrement</button>
      <button onClick={increment5} className='increment'>increment by 5</button>
    </div>
  )
}

export default App
