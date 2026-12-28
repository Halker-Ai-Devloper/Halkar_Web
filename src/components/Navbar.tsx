import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  FolderKanban,
  Globe,
  Home,
  Info,
  Layers,
  Menu,
  Moon,
  Search,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo.tsx';
import { useTheme } from '../contexts/ThemeContext.tsx';
import { scrollToSection } from '../lib/scroll.ts';
import { cn } from '../lib/utils.ts';

const NAV_LINKS = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'about', label: 'About', Icon: Info },
  { id: 'services', label: 'Services', Icon: Layers },
  { id: 'projects', label: 'Projects', Icon: FolderKanban },
  { id: 'community', label: 'Community', Icon: Globe },
];

interface NavbarProps {
  onOpenSearch: () => void;
}

export function Navbar({ onOpenSearch }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy for active section highlighting on the unified single page
  useEffect(() => {
    const targets = ['home', 'about', 'services', 'projects', 'community', 'contact']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

  const handleSectionClick = (sectionId: string) => {
    setMobileOpen(false);
    setActiveSection(sectionId);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
      window.setTimeout(() => scrollToSection(sectionId), 100);
    } else {
      scrollToSection(sectionId);
    }
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-40 transition-all duration-300',
        scrolled
          ? 'glass-surface bg-white/92 dark:bg-[#0A0C0A]/92 border-b border-slate-200/80 dark:border-[#4DFF14]/22 shadow-[0_10px_34px_rgba(10,12,10,0.08)] dark:shadow-[0_10px_36px_rgba(0,0,0,0.62)]'
          : 'bg-white/82 dark:bg-[#0A0C0A]/80 glass-surface border-b border-slate-200/50 dark:border-white/[0.08]'
      )}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Official Chrome Logo with subtle electric-lime glowing pulse */}
        <button
          type="button"
          onClick={() => handleSectionClick('home')}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DFF14] rounded-xl whitespace-nowrap shrink-0 py-1 cursor-pointer"
          aria-label="HALKAR AI DEVELOPERS Home"
        >
          <BrandLogo compact size="md" glowPulse />
        </button>

        {/* Zone 2: Clean floating icon links — no outer dock box or inner button frames */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-2"
        >
          {NAV_LINKS.map(({ id, label, Icon }) => {
            const isActive = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSectionClick(id)}
                aria-label={label}
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  'group relative inline-flex h-10 items-center justify-center px-2.5 text-[13px] font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DFF14] rounded-lg cursor-pointer',
                  isActive
                    ? 'text-[#1D7E00] dark:text-[#5BFF24]'
                    : 'text-slate-600 hover:text-[#1D7E00] dark:text-slate-300 dark:hover:text-[#5BFF24]'
                )}
              >
                <Icon
                  className={cn(
                    'relative z-10 h-[19px] w-[19px] shrink-0 transition-all duration-200 group-hover:scale-110',
                    isActive
                      ? 'drop-shadow-[0_0_8px_rgba(77,255,20,0.65)]'
                      : 'group-hover:drop-shadow-[0_0_8px_rgba(77,255,20,0.55)]'
                  )}
                  strokeWidth={isActive ? 2.25 : 1.9}
                />
                <span className="relative z-10 grid grid-cols-[0fr] transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr]">
                  <span className="overflow-hidden opacity-0 transition-all duration-200 group-hover:pl-2 group-hover:opacity-100 group-focus-visible:pl-2 group-focus-visible:opacity-100">
                    {label}
                  </span>
                </span>
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-2 bottom-0.5 h-[2px] rounded-full bg-[#1D7E00] dark:bg-[#4DFF14] dark:shadow-[0_0_10px_rgba(77,255,20,0.85)]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Search (Cmd+K), Theme, Console & Contact Us */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search (Ctrl+K or Cmd+K)"
            className="group inline-flex h-10 items-center justify-center px-2.5 rounded-lg text-[13px] font-semibold text-slate-600 hover:text-[#1D7E00] dark:text-slate-300 dark:hover:text-[#5BFF24] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DFF14] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Search className="h-[19px] w-[19px] shrink-0 transition-all duration-200 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(77,255,20,0.55)]" />
            <span className="hidden sm:grid grid-cols-[0fr] transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr]">
              <span className="overflow-hidden opacity-0 transition-all duration-200 group-hover:pl-2 group-hover:opacity-100 group-focus-visible:pl-2 group-focus-visible:opacity-100">
                Search
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="group inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:text-[#1D7E00] dark:text-slate-300 dark:hover:text-[#5BFF24] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DFF14] cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="h-[19px] w-[19px] transition-transform duration-300 group-hover:rotate-45 group-hover:drop-shadow-[0_0_8px_rgba(77,255,20,0.65)]" />
            ) : (
              <Moon className="h-[19px] w-[19px] transition-transform duration-300 group-hover:-rotate-12" />
            )}
          </button>

          <Link
            to="/admin"
            aria-label="Admin Console"
            className="group hidden lg:inline-flex h-10 items-center justify-center px-2.5 rounded-lg text-[13px] font-semibold text-slate-600 hover:text-[#1D7E00] dark:text-slate-300 dark:hover:text-[#5BFF24] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DFF14] whitespace-nowrap shrink-0"
          >
            <Terminal className="h-[19px] w-[19px] shrink-0 transition-all duration-200 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(77,255,20,0.55)]" />
            <span className="grid grid-cols-[0fr] transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr]">
              <span className="overflow-hidden opacity-0 transition-all duration-200 group-hover:pl-2 group-hover:opacity-100 group-focus-visible:pl-2 group-focus-visible:opacity-100">
                Console
              </span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => handleSectionClick('contact')}
            className="group hidden sm:inline-flex btn-dev-primary h-10 rounded-xl px-4.5 ml-1"
          >
            <span>Contact Us</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg text-slate-700 dark:text-slate-200 hover:text-[#1D7E00] dark:hover:text-[#5BFF24] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated responsive mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-slate-200 dark:border-[#4DFF14]/20 bg-white/95 dark:bg-[#111411]/96 glass-surface px-4 py-4 space-y-1.5 shadow-xl"
          >
            {NAV_LINKS.map(({ id, label, Icon }) => {
              const isActive = activeSection === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSectionClick(id)}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 cursor-pointer',
                    isActive
                      ? 'text-[#1D7E00] dark:text-[#5BFF24]'
                      : 'text-slate-700 dark:text-slate-200 hover:text-[#1D7E00] dark:hover:text-[#5BFF24]'
                  )}
                >
                  <Icon className="h-[18px] w-[18px] shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
            <div className="pt-3 mt-2 border-t border-slate-200 dark:border-white/10 space-y-2.5">
              <button
                type="button"
                onClick={() => handleSectionClick('contact')}
                className="group btn-dev-primary w-full py-2.5"
              >
                <span>Contact Us</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
              <Link to="/admin" className="btn-dev w-full py-2.5">
                <Terminal className="h-4 w-4 text-[#1D7E00] dark:text-[#5BFF24]" />
                <span>Admin Console</span>
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
