import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../views/Home';
import ProtectedRoute from '../components/ProtectedRoute';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      {/* Ejemplo de ruta protegida futura: */}
      {/* 
      <Route path="/user/dashboard" element={
        <ProtectedRoute requiredRole="user">
          <UserDashboard />
        </ProtectedRoute>
      } />
      */}
    </Routes>
  );
};

export default AppRoutes;
