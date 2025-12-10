import { createContext, useState, useEffect, useContext } from 'react';
import { api } from '../services/mockApi';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('cinehub_current_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const data = await api.login(email, password);
      setUser(data.user);
      localStorage.setItem('cinehub_token', data.token);
      localStorage.setItem('cinehub_current_user', JSON.stringify(data.user));
      return data;
    } catch (error) {
      throw error;
    }
  };

  const register = async (name, email, password) => {
    return await api.register(name, email, password);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('cinehub_token');
    localStorage.removeItem('cinehub_current_user');
  };

  const updateUserWatchlist = (newWatchlist) => {
    const updatedUser = { ...user, watchlist: newWatchlist };
    setUser(updatedUser);
    localStorage.setItem('cinehub_current_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateUserWatchlist, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);