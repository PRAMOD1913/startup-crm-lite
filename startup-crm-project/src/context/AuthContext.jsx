import React, { createContext, useState, useContext, useEffect } from 'react';
import authService from '../services/authService';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('crm-token'));
  const [isLoading, setIsLoading] = useState(true);
  
  // Since AuthProvider is high up, we might not want to use useNavigate here if it's above BrowserRouter.
  // We'll handle navigation inside the components or use window.location if necessary, but 
  // typically we pass the router context, or handle navigation in the page itself.
  // However, for logout redirection, it's safer to just set state and let ProtectedRoute handle it.

  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        try {
          const res = await authService.getProfile();
          // Assuming backend returns { success: true, data: user }
          if (res.success) {
            setUser(res.data);
          }
        } catch (error) {
          console.error("Failed to fetch profile", error);
          // Token might be expired or invalid
          setToken(null);
          localStorage.removeItem('crm-token');
        }
      }
      setIsLoading(false);
    };

    initAuth();
  }, [token]);

  const login = async (email, password) => {
    try {
      const res = await authService.login(email, password);
      if (res.success) {
        const { token: newToken, user: userData } = res;
        localStorage.setItem('crm-token', newToken);
        setToken(newToken);
        setUser(userData);
        toast.success('Logged in successfully');
        return true;
      }
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      return false;
    }
  };

  const register = async (name, email, password) => {
    try {
      const res = await authService.register(name, email, password);
      if (res.success) {
        const { token: newToken, user: userData } = res;
        localStorage.setItem('crm-token', newToken);
        setToken(newToken);
        setUser(userData);
        toast.success('Registered successfully');
        return true;
      }
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      return false;
    }
  };

  const logout = () => {
    authService.logout();
    setToken(null);
    setUser(null);
    toast.success('Logged out successfully');
    // Navigation to /login should be handled by components or ProtectedRoute
  };

  const updateUser = (newData) => {
    setUser((prev) => ({ ...prev, ...newData }));
  };

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
