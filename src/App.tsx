import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { PublicLayout } from './components/PublicLayout.tsx';
import { OnePageSite } from './pages/OnePageSite.tsx';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage.tsx';

export default function App() {
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  return (
    <>
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<OnePageSite />} />
          <Route path="/about" element={<OnePageSite initialSection="about" />} />
          <Route path="/services" element={<OnePageSite initialSection="services" />} />
          <Route path="/projects" element={<OnePageSite initialSection="projects" />} />
          <Route path="/community" element={<OnePageSite initialSection="community" />} />
          <Route path="/contact" element={<OnePageSite initialSection="contact" />} />
        </Route>
        <Route path="/admin" element={<AdminDashboardPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
