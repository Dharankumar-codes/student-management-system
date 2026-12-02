import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import {
  fetchProfile,
  loginAccount,
  logoutAccount,
  registerAccount,
  updateProfile,
} from '../services/authService.js';
import { registerUnauthorizedHandler } from '../services/apiClient.js';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);
  const [sessionNotice, setSessionNotice] = useState('');

  const clearSession = useCallback((notice = '') => {
    setUser(null);
    if (notice) {
      setSessionNotice(notice);
    }
  }, []);

  useEffect(() => {
    registerUnauthorizedHandler((message) => {
      clearSession(message || 'Your session expired. Please sign in again.');
    });
  }, [clearSession]);

  useEffect(() => {
    let isMounted = true;

    const restoreSession = async () => {
      try {
        const response = await fetchProfile();
        if (isMounted) {
          setUser(response?.data?.user || null);
        }
      } catch {
        if (isMounted) {
          setUser(null);
        }
      } finally {
        if (isMounted) {
          setInitializing(false);
        }
      }
    };

    restoreSession();

    return () => {
      isMounted = false;
    };
  }, []);

  const login = useCallback(async (credentials) => {
    setSessionNotice('');
    const response = await loginAccount(credentials);
    setUser(response.data.user);
    return response.data.user;
  }, []);

  const register = useCallback(async (formData) => {
    setSessionNotice('');
    const response = await registerAccount(formData);
    setUser(response.data.user);
    return response.data.user;
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutAccount();
    } finally {
      setUser(null);
      setSessionNotice('');
    }
  }, []);

  const saveProfile = useCallback(async (profileData) => {
    const response = await updateProfile(profileData);
    setUser(response.data.user);
    return response.data.user;
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      initializing,
      sessionNotice,
      clearSessionNotice: () => setSessionNotice(''),
      login,
      register,
      logout,
      saveProfile,
    }),
    [user, initializing, sessionNotice, login, register, logout, saveProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
