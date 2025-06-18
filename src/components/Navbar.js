import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-semibold tracking-wide">FancyPlus</Link>
        <div className="flex gap-4">
          <Link to="/" className="hover:underline">Inicio</Link>
          {/* Más links se agregarán cuando haya autenticación */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
