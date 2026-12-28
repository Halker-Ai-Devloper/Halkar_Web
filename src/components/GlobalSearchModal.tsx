import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  CornerDownLeft,
  FolderKanban,
  Globe,
  HelpCircle,
  Home,
  Info,
  Layers,
  Mail,
  MessageSquareQuote,
  Search,
  X,
} from 'lucide-react';
import { useSite } from '../contexts/SiteContext.tsx';
import { scrollToSection } from '../lib/scroll.ts';
import { cn } from '../lib/utils.ts';

type SearchResultType = 'section' | 'service' | 'project';

interface SearchResultItem {
  id: string;
  type: SearchResultType;
  title: string;
  subtitle: string;
  meta: string;
  action: () => void;
}

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
}

const TYPE_META: Record<SearchResultType, { label: string; Icon: typeof Search }> = {
  section: { label: 'Jump to Section', Icon: ArrowRight },
  service: { label: 'Services', Icon: Layers },
  project: { label: 'Projects', Icon: FolderKanban },
};

const QUICK_SECTIONS = [
  { id: 'home', title: 'Home', subtitle: 'Hero overview and organization highlights', Icon: Home },
  { id: 'about', title: 'About Us', subtitle: 'Our story, mission, vision, values, and approach', Icon: Info },
  { id: 'services', title: 'Services', subtitle: 'All 10 AI, software, design, and training services', Icon: Layers },
  { id: 'projects', title: 'Projects', subtitle: 'Portfolio of completed and ongoing builds', Icon: FolderKanban },
  { id: 'community', title: 'Community', subtitle: 'Workshops, hackathons, and membership application', Icon: Globe },
  { id: 'testimonials', title: 'Testimonials', subtitle: 'Feedback from our technology partners', Icon: MessageSquareQuote },
  { id: 'faq', title: 'FAQ', subtitle: 'Common questions on AI development & consulting', Icon: HelpCircle },
  { id: 'contact', title: 'Contact Us', subtitle: 'Send a message or find us in Hargeisa', Icon: Mail },
];

export function GlobalSearchModal({ open, onClose }: GlobalSearchModalProps) {
  const { data } = useSite();
  const navigate = useNavigate();
  const location = useLocation();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const jumpToSection = (sectionId: string, onAfter?: () => void) => {
    onClose();
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
      window.setTimeout(() => {
        scrollToSection(sectionId);
        onAfter?.();
      }, 120);
    } else {
      scrollToSection(sectionId);
      onAfter?.();
    }
  };

  const results = useMemo<SearchResultItem[]>(() => {
    const q = query.trim().toLowerCase();

    if (!q) {
      return QUICK_SECTIONS.map((s) => ({
        id: `sec-${s.id}`,
        type: 'section' as const,
        title: s.title,
        subtitle: s.subtitle,
        meta: 'Section',
        action: () => jumpToSection(s.id),
      }));
    }

    const items: SearchResultItem[] = [];

    for (const s of data?.services || []) {
      const hay = `${s.title} ${s.shortDescription} ${s.fullDescription} ${s.deliverables.join(' ')}`.toLowerCase();
      if (hay.includes(q)) {
        items.push({
          id: `srv-${s.id}`,
          type: 'service',
          title: s.title,
          subtitle: s.shortDescription,
          meta: `Service ${s.number}`,
          action: () =>
            jumpToSection('services', () => {
              window.dispatchEvent(new CustomEvent('halkar:open-service', { detail: s.id }));
            }),
        });
      }
    }

    for (const p of data?.projects || []) {
      const hay = `${p.name} ${p.category} ${p.summary} ${p.description} ${p.technologies.join(' ')}`.toLowerCase();
      if (hay.includes(q)) {
        items.push({
          id: `prj-${p.id}`,
          type: 'project',
          title: p.name,
          subtitle: p.summary,
          meta: `${p.category} · ${p.status}`,
          action: () => jumpToSection('projects'),
        });
      }
    }

    return items.slice(0, 24);
  }, [query, data, location.pathname]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      const id = window.setTimeout(() => inputRef.current?.focus(), 20);
      document.body.style.overflow = 'hidden';
      return () => {
        window.clearTimeout(id);
        document.body.style.overflow = '';
      };
    }
    return undefined;
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        results[activeIndex].action();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, results, activeIndex, onClose]);

  // Group results by category while keeping flat index for keyboard nav
  const grouped = useMemo(() => {
    const groups: { type: SearchResultType; items: { item: SearchResultItem; flatIndex: number }[] }[] = [];
    results.forEach((item, flatIndex) => {
      let group = groups.find((g) => g.type === item.type);
      if (!group) {
        group = { type: item.type, items: [] };
        groups.push(group);
      }
      group.items.push({ item, flatIndex });
    });
    return groups;
  }, [results]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search services, projects, and sections"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-[12vh] pb-6 glass-surface"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 dark:border-[#4DFF14]/30 bg-white dark:bg-[#111411] shadow-[0_24px_80px_rgba(0,0,0,0.45)] dark:shadow-[0_24px_80px_rgba(0,0,0,0.75),0_0_40px_-16px_rgba(77,255,20,0.35)]"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 border-b border-slate-200 dark:border-white/10 px-5 py-4">
              <Search className="h-5 w-5 shrink-0 text-[#1D7E00] dark:text-[#5BFF24]" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services, projects, or jump to a section…"
                aria-label="Global search"
                className="flex-1 bg-transparent text-sm sm:text-base text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[58vh] overflow-y-auto p-3 space-y-4">
              {results.length === 0 ? (
                <div className="py-12 px-4 text-center">
                  <p className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    No results found for “{query}”
                  </p>
                  <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                    Try searching for AI, React, Somali, design, automation, or training.
                  </p>
                </div>
              ) : (
                grouped.map(({ type, items }) => {
                  const GroupIcon = TYPE_META[type].Icon;
                  return (
                    <div key={type}>
                      <p className="px-3 pb-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {TYPE_META[type].label}
                      </p>
                      <div className="space-y-0.5">
                        {items.map(({ item, flatIndex }) => {
                          const active = flatIndex === activeIndex;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onMouseEnter={() => setActiveIndex(flatIndex)}
                              onClick={item.action}
                              className={cn(
                                'flex w-full items-center gap-3.5 rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer',
                                active
                                  ? 'bg-[#1D7E00]/10 dark:bg-[#4DFF14]/15 text-slate-900 dark:text-white'
                                  : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.04]'
                              )}
                            >
                              <GroupIcon
                                className={cn(
                                  'h-4 w-4 shrink-0',
                                  active
                                    ? 'text-[#1D7E00] dark:text-[#5BFF24]'
                                    : 'text-slate-400'
                                )}
                              />
                              <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold truncate">{item.title}</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                  {item.meta}
                                  <span aria-hidden="true" className="mx-1.5">·</span>
                                  {item.subtitle}
                                </p>
                              </div>
                              {active && (
                                <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-[#1D7E00] dark:text-[#5BFF24]" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Keyboard Hints */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 dark:border-white/10 px-5 py-2.5 text-[11px] text-slate-500 dark:text-slate-400">
              <span>↑↓ Navigate · Enter Select · Esc Close</span>
              <span className="font-mono">Cmd+K / Ctrl+K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
