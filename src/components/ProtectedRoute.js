import React from 'react';
import { Navigate } from 'react-router-dom';

// Simulamos autenticación hasta que tengas AuthContext
const isAuthenticated = false; // ← cambiar cuando esté listo el contexto

const ProtectedRoute = ({ children, requiredRole }) => {
  if (!isAuthenticated) return <Navigate to="/login" />;

  // Lógica de roles futura: if (user.role !== requiredRole) return <Navigate to="/unauthorized" />

  return children;
};

export default ProtectedRoute;
