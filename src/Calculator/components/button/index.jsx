import React from 'react'

function Button(props) {
  function onBtnClick() {
   
    props.onClick(props.label);

  }
  return (
    <div>
      <button  onClick={onBtnClick}>{props.label}</button>
    </div>
  )
}

export default Button;
