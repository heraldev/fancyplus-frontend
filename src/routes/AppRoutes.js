import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../views/Home';
import RegisterUser from '../views/Public/RegisterUser';
import LoginGral from '../views/Public/LoginGral';
import HomeUser from '../views/User/HomeUser';
import ProtectedRoute from '../components/ProtectedRoute';
import SignosVitales from '../views/User/SignosVitales';
import Postura from '../views/User/Postura';
import AgendarCita from '../views/User/AgendarCita';
import Perfil from '../views/User/PerfilUser';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<RegisterUser />} />
      <Route path="/login" element={<LoginGral />} />

      {/* Rutas protegidas */}
      <Route
        path="/SignosVitales"
        element={
          <ProtectedRoute>
            <SignosVitales />
          </ProtectedRoute>
        }
      />
      <Route
        path="/Postura"
        element={
          <ProtectedRoute>
            <Postura />
          </ProtectedRoute>
        }
      />
      <Route
        path="/PerfilUser"
        element={
          <ProtectedRoute>
            <Perfil />
          </ProtectedRoute>
        }
      />
      <Route
        path="/AgendarCita"
        element={
          <ProtectedRoute>
            <AgendarCita />
          </ProtectedRoute>
        }
      />

      <Route
        path="/user/home"
        element={
          <ProtectedRoute>
            <HomeUser />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
