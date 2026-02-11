import React from "react";
import { useRef , useState} from "react";
 function Sum() {
    console.log("Sum component rendered");
    const [res,setRes]= useState(0);
    const [n1, setN1] = useState (0);
    const [n2, setN2] = useState (0);
   
    function handleInputn1(e){
        console.log("hello");
        setN1(e.target.value);
    }
    function handleInputn2(e) {
        console.log("hello1");
        setN2(1);
    }
    function handleSum() {
        const sum = parseInt(n1) + parseInt(n2);
       
        setRes(sum);
    }
    return <div>
    <input value={n1} onInput={handleInputn1} type="text"/>+
    <input value={n2} onInput={handleInputn2}  type="text"/>
    <button onClick={handleSum}>add</button>
    <div>Result:{res}</div>
    </div>}
    export default Sum;