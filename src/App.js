import logo from './logo.svg';
import './App.css';
import { Navbar } from './routing/Navbar';
import { Route, Routes} from 'react-router-dom';
import Home from './routing/Home';
import About from './routing/About';
import Nomatch from './routing/Nomatch';
import LocationDisplay from './routing/LocationDisplay';
import BlogPost from './routing/BlogPost';

import ControlledForm from './forms/ControlledForm';
import UncontrolledForm from './forms/UncontrolledForm';
import RegistrationForm from './forms/RegistrationForm';


import React from 'react';
import { ComponentC } from './hooks/ComponentC';
export const UserContext=React.createContext()
export const AddressContext=React.createContext()

function App() {
  return (
    <div className="App">  
     {/* <h2>------------------output of useContext
   hook-----------------</h2>
<UserContext.Provider value={"Ram"}>
  <AddressContext.Provider value={'Pune'}>
  <ComponentC />
  </AddressContext.Provider>
</UserContext.Provider> */}

<hr></hr>


        {/* <LocationDisplay></LocationDisplay>  */}
    <hr></hr>
   <Navbar/>
          <hr></hr>
     <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='about' element={<About/>}></Route>
       <Route path='about/next' element={<Home/>}></Route>
      <Route path='*' element={<Nomatch/>}></Route>
     </Routes><br/>
     {/* <hr></hr>
  <h1>Specifying and Reading Dynamic parameter  using useParams()</h1>   
      <hr></hr>
    <Routes>              
   <Route path="/page/:id" element={<BlogPost />} />  
   <Route path="/" element={<Home />} />
   <Route path='about' element={<About/>}></Route>        
    </Routes>        */}

    {/* <h1>---------------Controlled Form------------</h1>
    <ControlledForm></ControlledForm>
    <hr></hr>
       <h1>---------------UnControlled Form------------</h1>
    <UncontrolledForm></UncontrolledForm>
<hr></hr> */}

   <hr></hr>





    </div>
  );
}
export default App;
