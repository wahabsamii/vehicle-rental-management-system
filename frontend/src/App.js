import React from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import About from './pages/About';
import Vehicles from './pages/Vehicles';
import Details from './pages/Details';
import Contact from './pages/Contact';
import { ToastContainer } from 'react-toastify';
function App() {
  return (
    <>
    <ToastContainer />
    <BrowserRouter>
      <Routes>
         <Route path='/' Component={Home }/>
         <Route path='/login' Component={Login}/>
         <Route path='/signup' Component={Signup }/>
         <Route path='*' Component={NotFound}/>
         <Route path='/about' Component={About}/>
         <Route path='/vehicles' Component={Vehicles}/>
         <Route path='/details' Component={Details}/>
         <Route path='/contact' Component={Contact}/>
      </Routes>
    
    </BrowserRouter>
    </>
  )
}

export default App