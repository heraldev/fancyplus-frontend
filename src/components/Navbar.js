import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Ajusta la ruta si es necesario

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center">
        {/* Logo a la izquierda */}
        <Link to="/" className="flex items-center gap-2">
          <img src="/assets/logo.png" alt="Logo" className="h-12" />
          {/* <span className="text-xl font-semibold tracking-wide">FancyPlus</span> */}
        </Link>

        {/* Links en el centro */}
        {user && (
          <div className="flex-grow flex justify-center gap-8">
            <Link to="/SignosVitales" className="hover:underline hover:text-gray-200">
              Signos vitales
            </Link>
            <Link to="/Postura" className="hover:underline hover:text-gray-200">
              Postura
            </Link>
            <Link to="/AgendarCita" className="hover:underline hover:text-gray-200">
              Citas
            </Link>
          </div>
        )}

        {/* Login/Register o Usuario + logout a la derecha */}
        <div className="flex items-center gap-4 ml-auto">
          {!user ? (
            <>
              <Link
                to="/login"
                className="bg-blue px-6 py-2 rounded hover:bg-blue-700 transition"
              >
                Iniciar sesión
              </Link>
              <Link
                to="/register"
                className="bg-gray-200 text-gray-800 px-6 py-2 rounded hover:bg-gray-300 transition text-center"
              >
                Registrarse
              </Link>
            </>
          ) : (
            <>
              <span>Hola, <strong>{user.nombre}</strong></span>
              <Link to="/Perfiluser" className="hover:underline hover:text-gray-200">
              Perfil
            </Link>
              <button
                onClick={logout}
                className="bg-red-600 px-4 py-2 rounded hover:bg-red-700 transition"
              >
                Cerrar sesión
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
