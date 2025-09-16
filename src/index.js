import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
    <App />
    </BrowserRouter>
  </React.StrictMode>
);


// import React from "react";
// import ReactDOM from "react-dom";
// import { createBrowserRouter, RouterProvider } from "react-router-dom";
// import Root from "./routes/Root";
// import Home from "./routes/Home";
// import About from "./routes/About";

// const router = createBrowserRouter(
//   [ 
//      {    
//       path: "/",    
//       element: <Root />,    
//       children:
//        [     
//          { index: true, element: <Home /> },     
//           { path: "about", element: <About /> }    
//         ], 
//        },
//   ]);
  
// ReactDOM.createRoot(document.getElementById("root")).render(  
// <RouterProvider router={router} />
// );

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

reportWebVitals();
