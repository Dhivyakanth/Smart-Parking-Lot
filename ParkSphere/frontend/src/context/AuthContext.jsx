import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('parksphere_auth_user');
    return saved ? JSON.parse(saved) : {
      id: 'usr_admin_1',
      name: 'Alexander Wright',
      email: 'admin@parksphere.ai',
      role: 'Admin', // Default Admin
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      status: 'Active'
    };
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('parksphere_auth_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('parksphere_auth_user');
    }
  }, [user]);

  const login = (email, password, role = 'Admin') => {
    const newUser = {
      id: 'usr_' + Date.now(),
      name: email.split('@')[0].toUpperCase(),
      email,
      role,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      status: 'Active'
    };
    setUser(newUser);
    toast.success(`Logged in successfully as ${role}`);
    return true;
  };

  const register = (name, email, password, role = 'Operator') => {
    const newUser = {
      id: 'usr_' + Date.now(),
      name,
      email,
      role,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      status: 'Active'
    };
    setUser(newUser);
    toast.success(`Account registered! Welcome, ${name}`);
    return true;
  };

  const logout = () => {
    setUser(null);
    toast.success('Logged out successfully');
  };

  const switchRole = (newRole) => {
    if (!user) return;
    const updated = { ...user, role: newRole };
    setUser(updated);
    toast(`Switched active role to ${newRole}`, { icon: '🔄' });
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, switchRole, isAdmin: user?.role === 'Admin' }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
