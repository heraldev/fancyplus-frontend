import React from 'react';

const Home = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center pt-20 px-4">
      <h1 className="text-4xl font-bold text-blue-700 mb-8">Bienvenido a FancyPlus</h1>
      <p className="text-lg text-gray-600 text-center max-w-xl mb-10">
        Monitoreo de signos vitales, corrección de postura y más. Tu salud, en una sola plataforma.
      </p>
      <div className="flex gap-4">
        <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
          Iniciar sesión
        </button>
        <button className="bg-gray-200 text-gray-800 px-6 py-2 rounded hover:bg-gray-300 transition">
          Registrarse
        </button>
      </div>
    </div>
  );
};

export default Home;
