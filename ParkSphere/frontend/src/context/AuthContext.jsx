import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import axios from 'axios';
import api, { getApiError, setAccessToken, clearAccessToken, onSessionExpired } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  // Restore session on boot via the httpOnly refresh cookie
  useEffect(() => {
    const restore = async () => {
      try {
        const { data } = await axios.post('/api/auth/refresh', null, { withCredentials: true });
        setAccessToken(data.accessToken);
        setUser({
          id: data.user._id,
          name: data.user.name,
          email: data.user.email,
          role: data.user.role,
          avatar: `https://ui-avatars.com/api/?background=0D8ABC&color=fff&name=${encodeURIComponent(data.user.name)}`,
          status: 'Active'
        });
      } catch {
        // No valid session - stay logged out
      } finally {
        setInitializing(false);
      }
    };
    restore();

    return onSessionExpired(() => setUser(null));
  }, []);

  const mapUser = (u) => ({
    id: u._id || u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    avatar: `https://ui-avatars.com/api/?background=0D8ABC&color=fff&name=${encodeURIComponent(u.name)}`,
    status: 'Active'
  });

  const login = async (email, password) => {
    try {
      const { data } = await api.post('/auth/login', { email: String(email).trim().toLowerCase(), password });
      setAccessToken(data.accessToken);
      setUser(mapUser(data.user));
      toast.success(`Welcome back, ${data.user.name} (${data.user.role})`);
      return true;
    } catch (error) {
      toast.error(getApiError(error, 'Login failed'));
      return false;
    }
  };

  const register = async (name, email, password) => {
    try {
      const { data } = await api.post('/auth/register', { name, email: String(email).trim().toLowerCase(), password });
      setAccessToken(data.accessToken);
      setUser(mapUser(data.user));
      toast.success(`Account registered! Welcome, ${data.user.name}`);
      return true;
    } catch (error) {
      toast.error(getApiError(error, 'Registration failed'));
      return false;
    }
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      /* cookie/token cleanup happens regardless */
    }
    clearAccessToken();
    setUser(null);
    toast.success('Logged out successfully');
  };

  return (
    <AuthContext.Provider value={{ user, initializing, login, register, logout, isAdmin: user?.role === 'Admin' }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
