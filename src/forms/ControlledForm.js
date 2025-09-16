import React from "react";

function ControlledForm() 
{ 
     const [value, setValue] = React.useState('');
  const handleChange = (e) => 
    {    setValue(e.target.value);
      };  
    const greet=()=>{
        alert("Hello "+value);
    }
return (<>
<h1>Name:</h1> 
<input type="text" value={value} onChange={handleChange}/>
<button onClick={greet}>Greet</button>

</>
);
}
export default ControlledForm;
