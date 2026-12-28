import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { apiRequest } from '../lib/api.ts';
import type { AdminAuthState, AdminUser } from '../types/index.ts';

interface AuthContextValue {
  token: string | null;
  user: AdminUser | null;
  setupRequired: boolean;
  envManaged: boolean;
  loading: boolean;
  refreshAuthStatus: (overrideToken?: string | null) => Promise<void>;
  setupAdmin: (email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // Session token is kept strictly in React memory (never localStorage/sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AdminUser | null>(null);
  const [setupRequired, setSetupRequired] = useState(false);
  const [envManaged, setEnvManaged] = useState(false);
  const [loading, setLoading] = useState(true);

  const refreshAuthStatus = useCallback(
    async (overrideToken?: string | null) => {
      const activeToken = overrideToken !== undefined ? overrideToken : token;
      try {
        const status = await apiRequest<AdminAuthState>('/api/admin/status', {
          token: activeToken,
        });
        setSetupRequired(status.setupRequired);
        setEnvManaged(status.envManaged);
        if (status.authenticated && status.user) {
          setUser(status.user);
        } else {
          setUser(null);
          if (activeToken && !status.authenticated) {
            setToken(null);
          }
        }
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    },
    [token]
  );

  useEffect(() => {
    void refreshAuthStatus(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setupAdmin = useCallback(async (email: string, password: string) => {
    const res = await apiRequest<{ token: string; user: AdminUser }>('/api/admin/setup', {
      method: 'POST',
      body: { email, password },
    });
    setToken(res.token);
    setUser(res.user);
    setSetupRequired(false);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const res = await apiRequest<{ token: string; user: AdminUser }>('/api/admin/login', {
      method: 'POST',
      body: { email, password },
    });
    setToken(res.token);
    setUser(res.user);
    setSetupRequired(false);
  }, []);

  const logout = useCallback(async () => {
    try {
      await apiRequest('/api/admin/logout', { method: 'POST', token });
    } catch {
      // ignore logout network errors
    }
    setToken(null);
    setUser(null);
  }, [token]);

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        setupRequired,
        envManaged,
        loading,
        refreshAuthStatus,
        setupAdmin,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
