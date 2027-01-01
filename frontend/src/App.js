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
import AdminLayout from './layouts/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import AdminVehicles from './pages/admin/Vehicles';
import AddVehicle from './pages/admin/AddVehicle';
import EditVehicle from './pages/admin/EditVehicle';
import Categories from './pages/admin/Categories';
import Bookings from './pages/admin/Bookings';
import Customers from './pages/admin/Customers';
import Payments from './pages/admin/Payments';
import Maintenance from './pages/admin/Maintenance';
import Reports from './pages/admin/Reports';
import { Settings } from 'lucide-react';

function App() {
  return (
    <>
    <ToastContainer />
    <BrowserRouter>

      <Routes>
      {/* Public Routes */}
      <Route path="/" Component={Home} />
      <Route path="/login" Component={Login} />
      <Route path="/signup" Component={Signup} />
      <Route path="/about" Component={About} />
      <Route path="/vehicles" Component={Vehicles} />
      <Route path="/details" Component={Details} />
      <Route path="/contact" Component={Contact} />

      {/* Admin Login */}
      {/* <Route path="/admin/login" Component={AdminLogin} /> */}

      {/* Admin Routes */}
      <Route path="/admin" Component={AdminLayout}>
        <Route index Component={Dashboard} />
        <Route path="vehicles" Component={AdminVehicles} />
        <Route path="vehicles/add" Component={AddVehicle} />
        <Route path="vehicles/edit/:id" Component={EditVehicle} />
        <Route path="categories" Component={Categories} />
        <Route path="bookings" Component={Bookings} />
        <Route path="customers" Component={Customers} />
        <Route path="payments" Component={Payments} />
        <Route path="maintenance" Component={Maintenance} />
        <Route path="reports" Component={Reports} />
        <Route path="settings" Component={Settings} />
      </Route>

      {/* Not Found */}
      <Route path="*" Component={NotFound} />
    </Routes>
    
    </BrowserRouter>
    </>
  )
}

export default App