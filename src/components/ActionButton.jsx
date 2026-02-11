import React from 'react'

function ActionButton({label='',onClick=()=>{}}={}) {//what if user dont pass label so i provide defalut '' what if it dont pass onClick function so i made empty arrow function what if user dont send the object at all so provide a empty object

  return (
    <button onClick={onClick}>{label}</button>
  )
}

export default ActionButton
