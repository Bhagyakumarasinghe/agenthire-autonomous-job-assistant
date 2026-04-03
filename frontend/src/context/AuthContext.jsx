import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import apiClient from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('agenthire_user');
    return stored ? JSON.parse(stored) : null;
  });

  const [token, setToken] = useState(() => localStorage.getItem('agenthire_token') || '');

  useEffect(() => {
    if (token) {
      localStorage.setItem('agenthire_token', token);
    } else {
      localStorage.removeItem('agenthire_token');
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('agenthire_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('agenthire_user');
    }
  }, [user]);

  const value = useMemo(() => ({
    user,
    token,
    async register(payload) {
      const response = await apiClient.post('/register', payload);
      setUser(response.data.user);
      setToken(response.data.token);
      return response.data;
    },
    async login(payload) {
      const response = await apiClient.post('/login', payload);
      setUser(response.data.user);
      setToken(response.data.token);
      return response.data;
    },
    logout() {
      setUser(null);
      setToken('');
    }
  }), [user, token]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
