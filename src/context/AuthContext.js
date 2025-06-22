import { createContext, useContext, useState,useEffect  } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Al cargar la app intenta renovar el access token con la cookie
  useEffect(() => {
    refreshToken().finally(() => setLoading(false)); // listo cuando termina
  }, []);


  const register = async (userData) => {
    try {
      const res = await axios.post('http://localhost:5000/api/users/register', userData);
      return res.data;
    } catch (error) {
      throw error.response?.data || { message: 'Error en el registro' };
    }
  };

  // Esta función ya no hace la petición al backend
  const login = (token, user) => {
    setToken(token);
    setUser(user);
  };

  const refreshToken = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/users/refresh', null, {
        withCredentials: true,
      });

      console.log('Token renovado:', res.data);

      setToken(res.data.accessToken);
      setUser(res.data.user || null);
    } catch (err) {
      console.error('No se pudo renovar el token:', err.message);
      setToken(null);
      setUser(null);
    }
  };



  const logout = async () => {
    try {
      await axios.post('http://localhost:5000/api/users/logout', null, {
        withCredentials: true, // para enviar la cookie
      });
    } catch (err) {
      console.error('Error al cerrar sesión:', err.message);
    }

    setUser(null);
    setToken(null);
  };


  return (
    <AuthContext.Provider value={{ user, token, register, login ,refreshToken, logout,loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
