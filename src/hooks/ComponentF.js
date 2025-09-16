import { AddressContext, UserContext } from "../App"
import { useContext } from "react"
import React from "react"
 function ComponentF()
{ 
    const user= useContext(UserContext)
     const address=useContext(AddressContext) 

    return(<div id='comp_F'>
     {user} and {address} 
     <hr></hr>
    <UserContext.Consumer>
{user=>{
 return(
<AddressContext.Consumer>
{
  address=>{
      return(
     <div style={{border:"dotted",backgroundColor:"pink"}}>
  user context value {user},Address context val {address}
   </div>
     )
   }
 }
 </AddressContext.Consumer>
 )
}}
</UserContext.Consumer>
</div>)
} 

export default ComponentF;