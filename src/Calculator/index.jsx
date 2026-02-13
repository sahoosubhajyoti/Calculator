import React, { use } from 'react'
import { useState } from 'react';
import Input from './components/input';
import Button from './components/button';

function Calculator() {
    const [input,setInput] = useState('');
    const [operandA,setOperandA] = useState('');
    const [operandB,setOperandB] = useState('');
    const [result,setResult] = useState('');
    const [currentNum,setCurrentNum] = useState('');
    
    const [operator,setOperator] = useState('');
    
    const nums = new Array(10);
    const operators = ['+','-','*','/','%','='];
    function onInputChange(value) {
        console.log("input changed","operandA",operandA,"operandB",operandB);
          // setInput(value);
          // setOperandA(value);
          if(operandA){
             if(!operandB){
              const lastChar = value.split('').at(-1);
              setOperandB(lastChar);
              setCurrentNum(lastChar);

             }
             else{
              setCurrentNum(value);
              setOperandB(value);
             }
          }else{
          setCurrentNum(value);
          }
    }
    function checkOperator(operator){
      console.log("checking operator",operator,operandA,operandB);
      switch(operator){
        case '+':
          return Number(operandA) + Number(operandB);
        case '-':
          return Number(operandA) - Number(operandB); 
        case '*':
          return Number(operandA) * Number(operandB);
        case '/':
          return Number(operandA) / Number(operandB);
        case '%':
          return Number(operandA) % Number(operandB);
        default:
          return input;
      }
      
    }
    function onClickBtn(value) {
        console.log("opt button clicked");
       
        
      return () =>{
        setOperator(value);
        if(value === '='){
          const res = checkOperator(operator);
          setResult(res);
          setCurrentNum(res);
          setOperandA(res);
          setOperandB('');
        }
        else{
        setOperandA(currentNum);
        setCurrentNum('');
        }
        
      }
        
    }
     function onClickBtnOperand(value) {
        console.log("num button clicked",currentNum,"operandA",operandA);
        const num  = `${currentNum}${value}`;
        if(operandA) {
          if(!operandB){
            setOperandB(value);
            setCurrentNum(value);
          }
          else{
            setCurrentNum(num);
            setOperandB(num);
          }
        }
        else {
          setCurrentNum(num);
        }
        

    }
  return (
    <div>
      <Input value={currentNum} placeholder='enter' onInput={onInputChange}/>
        <div style={{display:"flex",gap:"10px",alignItems:"center",justifyContent:"center"}}>
       {operators.map((operators,idx)=>{
        return <Button key={idx} label={operators} onClick={onClickBtn(operators)}/>
       })}
      
        </div>
         select operator: {operator}
        <div style={{display:"flex",gap:"5px",alignItems:"center",justifyContent:"center"}}>
        {[...nums].map((_,idx)=>
        { return <Button key={idx} label={idx} onClick={onClickBtnOperand}/>})}
        </div>
        

    </div>
  )
}

export default Calculator;
