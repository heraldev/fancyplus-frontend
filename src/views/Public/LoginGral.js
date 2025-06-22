import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext'; // Verifica ruta correcta
import { useNavigate } from 'react-router-dom';

export default function LoginGral() {
  const [form, setForm] = useState({ correo: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Enviando formulario:', form); // nuevo log
    setError('');

    try {
      console.log('Datos enviados:', form);
        const res = await axios.post(
  'http://localhost:5000/api/users/login',
  {
    correo: form.correo,
    password: form.password
  },
  {
    withCredentials: true // ✅ aquí sí funciona
  }
);



      if (res.data && res.data.token) {
        // Asumo que tu hook login acepta (token, user)
        login(res.data.token, res.data.user);
        navigate('/user/home');  // Puedes cambiar la ruta a donde quieras ir después del login
      } else {
        setError('Credenciales inválidas');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error al iniciar sesión');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4">
      <h2 className="text-xl font-bold mb-4">Iniciar Sesión</h2>

      <label className="block mb-2">Correo</label>
      <input
        type="email"
        name="correo"
        value={form.correo}
        onChange={handleChange}
        required
        className="w-full p-2 border rounded mb-4"
      />

      <label className="block mb-2">Contraseña</label>
      <input
        type="password"
        name="password"
        value={form.password}
        onChange={handleChange}
        required
        className="w-full p-2 border rounded mb-4"
      />

      {error && <p className="text-red-600 mb-4">{error}</p>}

      <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded">
        Entrar
      </button>
    </form>
  );
}
