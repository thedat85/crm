import React, { createContext, useContext, useState, useCallback } from 'react';
import { staffList } from '../data/mockData';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [loginError, setLoginError] = useState('');

  const login = useCallback((staffId, password) => {
    // Mock authentication: accept any password that is non-empty
    const staff = staffList.find(s => s.id === staffId);
    if (!staff) {
      setLoginError('User not found');
      return false;
    }
    if (!password || password.length < 3) {
      setLoginError('Invalid password');
      return false;
    }
    // Simulate auth
    setCurrentUser(staff);
    setIsAuthenticated(true);
    setLoginError('');
    localStorage.setItem('crm_auth', JSON.stringify({ staffId: staff.id, ts: Date.now() }));
    return true;
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    localStorage.removeItem('crm_auth');
  }, []);

  const switchUser = useCallback((staffId) => {
    const staff = staffList.find(s => s.id === staffId);
    if (staff) {
      setCurrentUser(staff);
      localStorage.setItem('crm_auth', JSON.stringify({ staffId: staff.id, ts: Date.now() }));
    }
  }, []);

  // Auto-login from localStorage on mount
  React.useEffect(() => {
    const saved = localStorage.getItem('crm_auth');
    if (saved) {
      try {
        const { staffId } = JSON.parse(saved);
        const staff = staffList.find(s => s.id === staffId);
        if (staff) {
          setCurrentUser(staff);
          setIsAuthenticated(true);
        }
      } catch (e) {
        localStorage.removeItem('crm_auth');
      }
    }
  }, []);

  return (
    <AuthContext.Provider value={{
      isAuthenticated,
      currentUser,
      loginError,
      login,
      logout,
      switchUser,
      staffList
    }}>
      {children}
    </AuthContext.Provider>
  );
};
