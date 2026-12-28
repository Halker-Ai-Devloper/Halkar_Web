import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, Search, X } from 'lucide-react';
import { ServiceIcon } from './ServiceIcon.tsx';
import { Tilt3DCard } from './Tilt3DCard.tsx';
import { cn } from '../lib/utils.ts';
import type { ServiceItem } from '../types/index.ts';

type ServiceFilter =
  | 'All'
  | 'AI & Automation'
  | 'Web & Mobile'
  | 'Design & Research'
  | 'Security & Training';

const SERVICE_FILTERS: ServiceFilter[] = [
  'All',
  'AI & Automation',
  'Web & Mobile',
  'Design & Research',
  'Security & Training',
];

function classifyService(service: ServiceItem): Exclude<ServiceFilter, 'All'> {
  const hay = `${service.title} ${service.shortDescription} ${service.icon}`.toLowerCase();
  if (/(ai|machine learning|automation|workflow|brain|bot|data)/.test(hay)) {
    return 'AI & Automation';
  }
  if (/(web|mobile|app|software|api|cloud|full-stack|globe|smartphone|code)/.test(hay)) {
    return 'Web & Mobile';
  }
  if (/(design|ui|ux|research|innovation|pen|flask)/.test(hay)) {
    return 'Design & Research';
  }
  return 'Security & Training';
}

interface ServicesSectionProps {
  services: ServiceItem[];
  loading: boolean;
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesSection({
  services,
  loading,
  onSelectService,
}: ServicesSectionProps) {
  const prefersReduced = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<ServiceFilter>('All');
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);

  // Extract concise deliverable capability tags dynamically from loaded services
  const availableTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const s of services) {
      for (const d of s.deliverables) {
        const clean = d.trim();
        if (!clean) continue;
        counts.set(clean, (counts.get(clean) || 0) + 1);
      }
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 10)
      .map(([tag]) => tag);
  }, [services]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return services.filter((service) => {
      const matchesCategory =
        activeFilter === 'All' || classifyService(service) === activeFilter;
      const matchesTag =
        !activeTag ||
        service.deliverables.some((d) => d.toLowerCase() === activeTag.toLowerCase());
      const matchesQuery =
        !q ||
        service.title.toLowerCase().includes(q) ||
        service.shortDescription.toLowerCase().includes(q) ||
        service.fullDescription.toLowerCase().includes(q) ||
        service.deliverables.some((d) => d.toLowerCase().includes(q));
      return matchesCategory && matchesTag && matchesQuery;
    });
  }, [services, activeFilter, activeTag, search]);

  const hasActiveFilters = activeFilter !== 'All' || Boolean(activeTag) || Boolean(search.trim());
  const isUnfiltered = !hasActiveFilters;

  const resetFilters = () => {
    setActiveFilter('All');
    setActiveTag(null);
    setSearch('');
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden scroll-mt-[74px] border-b border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-[#111411]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(77,255,20,0.09),transparent_68%)] dark:bg-[radial-gradient(circle,rgba(77,255,20,0.12),transparent_68%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-22 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-8">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">
              Our Services
              <span aria-hidden="true" className="mx-2 text-slate-400">·</span>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Showing {filtered.length} of {services.length || 10}
              </span>
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08] text-balance">
              End-to-End AI, Software &amp;{' '}
              <span className="bg-gradient-to-r from-[#1D7E00] via-[#2BC900] to-[#1D7E00] dark:from-white dark:via-[#C6FFAB] dark:to-[#4DFF14] bg-clip-text text-transparent">
                Digital Engineering
              </span>
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-slate-600 dark:text-slate-400">
              From applied machine learning and full-stack platforms to product design, cybersecurity, and hands-on technical training.
            </p>
          </motion.div>

          {/* Instant Search Input */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search services or deliverables…"
              aria-label="Search services"
              className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0C0A] pl-10 pr-9 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#1D7E00] dark:focus:border-[#4DFF14] focus:outline-none focus:ring-2 focus:ring-[#4DFF14]/25 transition-colors"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear service search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Discipline Filter Tabs & Capability Tag Bar */}
        <div className="space-y-4 mb-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter services by discipline"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0C0A] p-1"
            >
              {SERVICE_FILTERS.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveFilter(filter)}
                    className={cn(
                      'relative rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                      active
                        ? 'text-slate-900 dark:text-[#070C05]'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="services-filter-indicator"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-slate-900/8 dark:bg-[#4DFF14] dark:shadow-[0_0_18px_-6px_rgba(77,255,20,0.8)]"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D7E00] dark:text-[#5BFF24] hover:underline cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
                Reset filters
              </button>
            )}
          </div>

          {availableTags.length > 0 && (
            <div
              role="group"
              aria-label="Filter services by capability tag"
              className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 border-t border-slate-200/70 dark:border-white/[0.08]"
            >
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Quick tags:
              </span>
              {availableTags.map((tag) => {
                const selected = activeTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveTag((prev) => (prev === tag ? null : tag))}
                    className={cn(
                      'text-xs font-medium transition-all duration-150 cursor-pointer pb-0.5 border-b',
                      selected
                        ? 'text-[#1D7E00] dark:text-[#5BFF24] border-[#1D7E00] dark:border-[#4DFF14] font-semibold'
                        : 'text-slate-600 dark:text-slate-400 border-transparent hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-white/25'
                    )}
                  >
                    #{tag}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Service Cards Bento Grid */}
        {loading && services.length === 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-64 animate-pulse rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0C0A]"
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0C0A] p-14 text-center">
            <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              No services match your current filter
            </p>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
              Try clearing your search keyword or switching capability tags.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 btn-primary px-5 py-2.5 cursor-pointer"
            >
              Show All Services
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((service, index) => {
                const isFlagship = isUnfiltered && index < 2;
                const spanClass = isFlagship ? 'lg:col-span-6' : 'lg:col-span-4';

                return (
                  <motion.article
                    key={service.id}
                    layout
                    initial={prefersReduced ? false : { opacity: 0, y: 24, rotateX: 10 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(index * 0.04, 0.24),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={spanClass}
                  >
                    <Tilt3DCard
                      maxTilt={isFlagship ? 6 : 8}
                      className={cn(
                        'group overflow-hidden rounded-2xl border bg-white dark:bg-[#0A0C0A] hover:border-[#1D7E00]/55 dark:hover:border-[#4DFF14]/65 hover:shadow-[0_20px_48px_-16px_rgba(29,126,0,0.18)] dark:hover:shadow-[0_24px_56px_-14px_rgba(77,255,20,0.28)]',
                        isFlagship
                          ? 'border-[#1D7E00]/25 dark:border-[#4DFF14]/25 p-8'
                          : 'border-slate-200 dark:border-white/10 p-7'
                      )}
                    >
                      <div
                        className="flex h-full flex-col justify-between"
                        style={prefersReduced ? undefined : { transform: 'translateZ(24px)' }}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-4">
                            <span
                              className={cn(
                                'inline-flex items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-105',
                                isFlagship
                                  ? 'h-13 w-13 bg-[#1D7E00]/12 text-[#1D7E00] dark:bg-[#4DFF14]/15 dark:text-[#5BFF24] dark:group-hover:shadow-[0_0_24px_-4px_rgba(77,255,20,0.6)]'
                                  : 'h-11 w-11 bg-[#1D7E00]/10 text-[#1D7E00] dark:bg-[#4DFF14]/15 dark:text-[#5BFF24]'
                              )}
                            >
                              <ServiceIcon
                                name={service.icon}
                                className={isFlagship ? 'h-6 w-6' : 'h-5 w-5'}
                              />
                            </span>
                            <div className="flex items-center gap-2.5">
                              {isFlagship && (
                                <span className="text-[11px] font-semibold tracking-wide text-[#1D7E00] dark:text-[#5BFF24]">
                                  Core Focus
                                </span>
                              )}
                              <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums">
                                {service.number}
                              </span>
                            </div>
                          </div>

                          <h3
                            className={cn(
                              'mt-6 font-display font-bold text-slate-900 dark:text-white tracking-tight',
                              isFlagship ? 'text-2xl' : 'text-xl'
                            )}
                          >
                            {service.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                            {isFlagship ? service.fullDescription : service.shortDescription}
                          </p>

                          {isFlagship && service.deliverables.length > 0 && (
                            <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {service.deliverables.slice(0, 4).map((item) => (
                                <li
                                  key={item}
                                  className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#1D7E00] dark:text-[#5BFF24]" />
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setActiveTag((prev) => (prev === item ? null : item))
                                    }
                                    className="truncate hover:text-[#1D7E00] dark:hover:text-[#5BFF24] transition-colors cursor-pointer"
                                  >
                                    {item}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>

                        <div className="mt-6 pt-5 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 truncate">
                            {service.deliverables.slice(0, 2).map((tag, tagIdx) => (
                              <span key={tag} className="inline-flex items-center gap-1.5">
                                {tagIdx > 0 && <span aria-hidden="true">·</span>}
                                <button
                                  type="button"
                                  onClick={() =>
                                    setActiveTag((prev) => (prev === tag ? null : tag))
                                  }
                                  className={cn(
                                    'hover:text-[#1D7E00] dark:hover:text-[#5BFF24] transition-colors cursor-pointer',
                                    activeTag === tag &&
                                      'text-[#1D7E00] dark:text-[#5BFF24] font-semibold'
                                  )}
                                >
                                  {tag}
                                </button>
                              </span>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => onSelectService(service)}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D7E00] dark:text-[#5BFF24] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>Explore</span>
                            {isFlagship ? (
                              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            ) : (
                              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                            )}
                          </button>
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] scale-x-0 origin-left bg-gradient-to-r from-[#1D7E00] via-[#4DFF14] to-transparent transition-transform duration-300 group-hover:scale-x-100"
                      />
                    </Tilt3DCard>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
