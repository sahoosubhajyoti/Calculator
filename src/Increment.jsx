import React from 'react'
import { useState } from 'react'
import ActionButton from './components/ActionButton'

function Increment() {
    console.log("re-render");
    const [count,setCount] = useState(0);
    const [flag,setFlag] = useState(0);
    function Increment() {
        setCount(count+1);
        setFlag(flag+1);
    }
    function Decrement() {
        setCount(count-1);
    }
 return (
    <div>
     <ActionButton label='+' onClick={Increment}/>
     <ActionButton label='-' onClick={Decrement}/>
     <div>{count}</div>
    </div>
  )
}

export default Increment
