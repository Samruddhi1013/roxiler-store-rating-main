import React, { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import './App.css';


import Footer from './components/layout/Footer';
import Header from './components/layout/Header';

import Login from './components/auth/Login';
import Register from './components/auth/Register';


import AdminDashboard from './components/dashboards/AdminDashboard';
import StoreOwnerDashboard from './components/dashboards/StoreOwnerDashboard';
import UserDashboard from './components/dashboards/UserDashboard';


import AddUser from './components/admin/AddUser';
import UserDetails from './components/admin/UserDetails';
import UsersList from './components/admin/UsersList';


import AddStore from './components/admin/AddStore';
import StoresList from './components/stores/StoresList';


import ChangePassword from './components/profile/ChangePassword';


import About from './components/pages/About';


import ProtectedRoute from './components/auth/ProtectedRoute';
import { initializeData } from './utils/dataUtils';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    
    initializeData();
    
    
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (user) {
      setIsLoggedIn(true);
      setCurrentUser(user);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  return (
    <div className="App">
      <Header isLoggedIn={isLoggedIn} currentUser={currentUser} onLogout={handleLogout} />
      <div className="container mt-4">
        <Routes>
         
          <Route path="/login" element={!isLoggedIn ? <Login setIsLoggedIn={setIsLoggedIn} setCurrentUser={setCurrentUser} /> : <Navigate to="/dashboard" />} />
          <Route path="/register" element={!isLoggedIn ? <Register /> : <Navigate to="/dashboard" />} />
          <Route path="/about" element={<About />} />
          
       
          <Route path="/dashboard" element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              {currentUser?.role === 'admin' ? <AdminDashboard /> : 
               currentUser?.role === 'store' ? <StoreOwnerDashboard /> : 
               <UserDashboard />}
            </ProtectedRoute>
          } />
          
        
          <Route path="/admin/users" element={
            <ProtectedRoute isLoggedIn={isLoggedIn} requiredRole="admin">
              <UsersList />
            </ProtectedRoute>
          } />
          <Route path="/admin/users/add" element={
            <ProtectedRoute isLoggedIn={isLoggedIn} requiredRole="admin">
              <AddUser />
            </ProtectedRoute>
          } />
          <Route path="/admin/users/:id" element={
            <ProtectedRoute isLoggedIn={isLoggedIn} requiredRole="admin">
              <UserDetails />
            </ProtectedRoute>
          } />
          <Route path="/admin/stores/add" element={
            <ProtectedRoute isLoggedIn={isLoggedIn} requiredRole="admin">
              <AddStore />
            </ProtectedRoute>
          } />
          
        
          <Route path="/stores" element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <StoresList currentUser={currentUser} />
            </ProtectedRoute>
          } />
          
          <Route path="/change-password" element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <ChangePassword currentUser={currentUser} />
            </ProtectedRoute>
          } />
          
          <Route path="/" element={<Navigate to={isLoggedIn ? "/dashboard" : "/login"} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
