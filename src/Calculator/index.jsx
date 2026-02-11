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
        console.log("button clicked");
       
        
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
        }
        
      }
        
    }
     function onClickBtnOperand(value) {
        console.log("button clicked");
        
        if(operator === '') {
          setOperandA(currentValue);
        }
        else{
          setOperandB(currentValue);
        }
        

    }
  return (
    <div>
      <Input value={currentNum} placeholder='enter' onInput={onInputChange}/>
        <div>
       {operators.map((operators,idx)=>{
        return <Button key={idx} label={operators} onClick={onClickBtn(operators)}/>
       })}
       select operator: {operator}
        </div>
        <div>
        {[...nums].map((_,idx)=>
        { return <Button key={idx} label={idx} onClick={onClickBtnOperand}/>})}
        </div>

    </div>
  )
}

export default Calculator;
