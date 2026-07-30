import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { getMeRequest, loginRequest, registerRequest } from '../services/authService.js';

export const AuthContext = createContext(null);

const TOKEN_KEY = 'ginger_token';
const USER_KEY = 'ginger_user';

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem(USER_KEY);
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [isLoading, setIsLoading] = useState(Boolean(token));

  const persistSession = useCallback((nextToken, nextUser) => {
    localStorage.setItem(TOKEN_KEY, nextToken);
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
    setToken(nextToken);
    setUser(nextUser);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    if (!token) {
      setIsLoading(false);
      return undefined;
    }

    let mounted = true;
    getMeRequest()
      .then(({ data }) => {
        if (mounted) {
          setUser(data.user);
          localStorage.setItem(USER_KEY, JSON.stringify(data.user));
        }
      })
      .catch(() => {
        if (mounted) logout();
      })
      .finally(() => mounted && setIsLoading(false));

    return () => {
      mounted = false;
    };
  }, [token, logout]);

  const login = useCallback(async (credentials) => {
    const { data } = await loginRequest(credentials);
    persistSession(data.token, data.user);
    return data.user;
  }, [persistSession]);

  const register = useCallback(async (details) => {
    const { data } = await registerRequest(details);
    persistSession(data.token, data.user);
    return data.user;
  }, [persistSession]);

  const value = useMemo(
    () => ({ user, token, isAuthenticated: Boolean(token && user), isLoading, login, register, logout, setUser }),
    [user, token, isLoading, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
