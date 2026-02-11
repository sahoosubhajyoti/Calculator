import React from 'react'

function Button(props) {
  function onBtnClick() {
    if(Number.isFinite(props.label)){
      console.log("number button clicked",props.label);
      
    }
    else{
      console.log("operator button clicked",props.label);
    
    }
    props.onClick(props.label);

  }
  return (
    <div>
      <button  onClick={onBtnClick}>{props.label}</button>
    </div>
  )
}

export default Button;
