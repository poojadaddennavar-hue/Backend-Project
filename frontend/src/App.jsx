import React from 'react'
import {BrowserRouter,Routes,Route,Link}from 'react-router-dom';
import Login from './pages/Login'
import Signin from './pages/Signin';
import Products from  "./pages/Products"
import Footer from "./pages/Footer";
const App = () => {
  
   
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<div> <Login/>  </div>} />
            <Route path="/Signin" element={<div><Signin/>  </div>} />
             <Route path="/products" element={<div><Products/> <Footer/> </div>} />
             <Route path="/footer" element={<Footer/>} />
             

    
      </Routes>
      </BrowserRouter>
    </div>
  )
}


export default App