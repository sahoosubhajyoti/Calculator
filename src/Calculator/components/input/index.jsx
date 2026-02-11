import React from 'react'

function Input(props) {
    function handleChange(e){
        props.onInput(e.target.value);
    }
  return (
    <div>
      <input value={props.value} placeholder={props.placeholder} onInput={handleChange}/>
    </div>
  )
}

export default Input
