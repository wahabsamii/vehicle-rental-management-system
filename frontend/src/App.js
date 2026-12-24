import React from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

function App() {
  return (
    <BrowserRouter>
      <Routes>
         <Route path='/' Component={Home }/>
         <Route path='/login' Component={Login}/>
         <Route path='/signup' Component={Signup }/>
         <Route path='*' Component={NotFound}/>
      </Routes>
    
    </BrowserRouter>
  )
}

export default App