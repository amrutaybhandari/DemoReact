import { useState } from "react"

export const CounterNew=()=>
{
    const [c1,setCount] =useState(0)

    return <div>
        <h1>Count is {c1}</h1>
        <button onClick={()=>setCount(c1+1)}>Click1</button>
    </div>

}