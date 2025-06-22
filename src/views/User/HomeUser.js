// src/views/User/HomeUser.js
import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';

export default function HomeUser() {
  const { user, token, logout } = useAuth();
  const [protectedData, setProtectedData] = useState(null);

  useEffect(() => {
    const fetchProtectedData = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/users/protected', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true // importante si usas cookies httpOnly para refresh tokens
        });
        setProtectedData(res.data);
      } catch (err) {
        console.error('Error al obtener datos protegidos:', err.response?.data || err.message);
      }
    };

    if (token) {
      fetchProtectedData();
    }
  }, [token]);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Bienvenido, {user?.nombre}!</h1>

      {protectedData && (
        <div className="mt-4 p-4 border rounded bg-gray-100">
          <p className="font-semibold">Mensaje del backend:</p>
          <pre>{protectedData.message}</pre>
        </div>
      )}

      <button onClick={logout} className="mt-4 bg-red-600 text-white px-4 py-2 rounded">
        Cerrar sesión
      </button>
    </div>
  );
}
