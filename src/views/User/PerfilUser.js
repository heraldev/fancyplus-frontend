import React from 'react';

const Perfil = () => {
  // Datos de ejemplo
  const usuario = {
    nombre: 'Juan',
    apellido: 'Pérez',
    edad: 28,
    foto: 'https://via.placeholder.com/150', // Imagen por defecto
  };

  const productos = [
    {
      nombre: 'Playera Inteligente',
      usuario: 'JuanP',
      edad: 28,
      parentesco: 'Propietario',
    },
    {
      nombre: 'Reloj Fitness',
      usuario: 'AnaM',
      edad: 30,
      parentesco: 'Familiar',
    },
    {
      nombre: 'Zapatos Inteligentes',
      usuario: 'CarlosG',
      edad: 35,
      parentesco: 'Amigo',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded shadow mt-8">
      {/* Sección perfil */}
      <div className="flex flex-col items-center mb-8">
        <img
          src={"https://cdn-icons-png.flaticon.com/512/3135/3135768.png"}
          alt="Foto de perfil"
          className="w-40 h-40 rounded-full object-cover shadow-md mb-4"
        />
        <h1 className="text-3xl font-bold">{`${usuario.nombre} ${usuario.apellido}`}</h1>
        <p className="text-gray-600">Edad: {usuario.edad} años</p>
      </div>

      {/* Tabla de productos */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Productos</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 rounded">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-2 px-4 border-b border-gray-300 text-left">Producto</th>
                <th className="py-2 px-4 border-b border-gray-300 text-left">Usuario</th>
                <th className="py-2 px-4 border-b border-gray-300 text-left">Edad</th>
                <th className="py-2 px-4 border-b border-gray-300 text-left">Parentesco</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((prod, idx) => (
                <tr
                  key={idx}
                  className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                >
                  <td className="py-2 px-4 border-b border-gray-300">{prod.nombre}</td>
                  <td className="py-2 px-4 border-b border-gray-300">{prod.usuario}</td>
                  <td className="py-2 px-4 border-b border-gray-300">{prod.edad}</td>
                  <td className="py-2 px-4 border-b border-gray-300">{prod.parentesco}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Perfil;
