import { useState } from "react"
import { useEffect } from "react";

export const Counter=()=>
{
   // const [c1,setCounter]=useState(0);
    var _useState=useState(0);
    const c1=_useState[0];
    const setCounter=_useState[1];
    const [count, setCount]=useState(0);
    useEffect(()=>
    {
      document.title=`you cliked ${c1} times`;
    })
   
  // useEffect(() => {
      
  //       const timer = setTimeout(() => console.log("Hello, World!"), 2000);
  //       return () => clearTimeout(timer);
  //     }, []); 
//it will be called two times when component is rendered for first time and when state changes
 useEffect(()=>{
     console.log("useEffect called\n");
     setCount(()=>c1*2)
 },[c1])
    
    return(<div>
        <h3>React demo with useState and useEffect hook</h3>
        <h2>{count}</h2>
        <button onClick={()=>setCounter(c1+1)}>count {c1}</button>

    </div>)

}
