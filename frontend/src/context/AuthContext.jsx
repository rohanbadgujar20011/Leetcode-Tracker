import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { AuthService } from '../services/api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function bootstrap() {
      try {
        if (token) {
          const me = await AuthService.me();
          if (active) setUser(me);
        } else if (active) {
          setUser(null);
        }
      } catch {
        logout();
      } finally {
        if (active) setLoading(false);
      }
    }
    bootstrap();
    return () => { active = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const login = async (email, password) => {
    const { token: t } = await AuthService.login(email, password);
    localStorage.setItem('token', t);
    setToken(t);
    const me = await AuthService.me();
    setUser(me);
  };

  const register = async (name, email, password) => {
    const { token: t } = await AuthService.register(name, email, password);
    localStorage.setItem('token', t);
    setToken(t);
    const me = await AuthService.me();
    setUser(me);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setToken(null);
  };

  const value = useMemo(() => ({ token, user, loading, login, register, logout }), [token, user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}


