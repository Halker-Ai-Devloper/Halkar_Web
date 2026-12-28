import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { apiRequest } from '../lib/api.ts';
import type { PublicSiteData } from '../types/index.ts';

interface SiteContextValue {
  data: PublicSiteData | null;
  loading: boolean;
  error: string | null;
  refreshSiteData: () => Promise<void>;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<PublicSiteData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshSiteData = useCallback(async () => {
    try {
      setError(null);
      const res = await apiRequest<PublicSiteData>('/api/public/site');
      setData(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load organization data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshSiteData();
  }, [refreshSiteData]);

  return (
    <SiteContext.Provider value={{ data, loading, error, refreshSiteData }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used within SiteProvider');
  return ctx;
}
