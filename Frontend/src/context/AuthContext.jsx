import React, { createContext, useContext, useState, useEffect } from 'react';
import API from '../api/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Restore token & user from localStorage on page refresh
  const [token, setToken] = useState(() => localStorage.getItem('token') || null);
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user')) || null;
    } catch {
      return null;
    }
  });

  const isAuthenticated = !!token;

  // On app load: re-validate the stored token against the server.
  // If valid, refresh the user object. If invalid/expired, clear the session.
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (!storedToken) return;

    API.get('/auth/me')
      .then((res) => {
        // Token is valid — refresh user data from server
        setUser(res.data.user ?? res.data);
        setToken(storedToken);
      })
      .catch(() => {
        // Token is invalid or expired — clear session silently
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setToken(null);
        setUser(null);
      });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // runs once on mount

  /**
   * Call after a successful login/signup API response.
   * @param {string} jwtToken
   * @param {object} userData  – user object from the backend
   */
  const login = (jwtToken, userData) => {
    localStorage.setItem('token', jwtToken);
    localStorage.setItem('user', JSON.stringify(userData));
    setToken(jwtToken);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
