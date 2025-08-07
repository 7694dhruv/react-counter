import React, { useState } from 'react'
import './counetr.css'

const Counetr = () => {
  const [num , setnum] = useState(0);
  // useState is a hook that allows you to add state to functional components

  if(num < 0 ){
    alert("Negative value not allowed");
    setnum(0); 
  }
  if (num > 10){
    alert("Value cannot exceed 10");
    setnum(10); 
  }
  const Increment = ()=>{
    setnum(num + 1);
    console.log(num);
}  
const Decrement = ()=>{
    setnum(num - 1);
    console.log(num);
}
return (
    <div className="counter-container">

      <h1>Counter:{num}</h1>
      <button onClick={Increment}>Increment</button>
      <button onClick={Decrement}>Decrement</button>
    </div>
  )
}

export default Counetr;