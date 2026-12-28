import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar.tsx';
import { Footer } from './Footer.tsx';
import { GlobalSearchModal } from './GlobalSearchModal.tsx';

export function PublicLayout() {
  const { pathname, state, hash } = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);

  // Global Cmd+K / Ctrl+K keyboard shortcut to open instant search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scroll to top when visiting root without a target section
  useEffect(() => {
    const hasScrollTarget =
      Boolean((state as { scrollTo?: string } | null)?.scrollTo) || Boolean(hash);
    if (pathname === '/' && !hasScrollTarget) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, state, hash]);

  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-[#0A0C0A] text-slate-900 dark:text-slate-100">
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
