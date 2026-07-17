import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import type { User, AuthState } from '../types';

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: true,
  });

  useEffect(() => {
    const token = localStorage.getItem('polycare_token');
    const user = localStorage.getItem('polycare_user');
    if (token && user) {
      try {
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        setState({ user: JSON.parse(user), token, isAuthenticated: true, isLoading: false });
      } catch {
        localStorage.removeItem('polycare_token');
        localStorage.removeItem('polycare_user');
        setState(s => ({ ...s, isLoading: false }));
      }
    } else {
      setState(s => ({ ...s, isLoading: false }));
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const { data } = await axios.post<{ token: string; user: User }>('/api/auth/login', { email, password });
    localStorage.setItem('polycare_token', data.token);
    localStorage.setItem('polycare_user', JSON.stringify(data.user));
    axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
    setState({ user: data.user, token: data.token, isAuthenticated: true, isLoading: false });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('polycare_token');
    localStorage.removeItem('polycare_user');
    delete axios.defaults.headers.common['Authorization'];
    setState({ user: null, token: null, isAuthenticated: false, isLoading: false });
  }, []);

  return <AuthContext.Provider value={{ ...state, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
