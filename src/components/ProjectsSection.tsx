import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Eye,
  Search,
  Settings2,
  X,
} from 'lucide-react';
import { GithubIcon } from './SocialIcons.tsx';
import { SafeImage } from './SafeImage.tsx';
import { Tilt3DCard } from './Tilt3DCard.tsx';
import { cn, isSafeHref } from '../lib/utils.ts';
import type { Project, ProjectCategory } from '../types/index.ts';

const PROJECT_FILTERS: ('All Projects' | ProjectCategory)[] = [
  'All Projects',
  'AI & Machine Learning',
  'Web Development',
  'Mobile Applications',
  'UI/UX Design',
];

interface ProjectsSectionProps {
  projects: Project[];
  loading: boolean;
  onInquireProject: (projectName: string) => void;
}

export function ProjectsSection({
  projects,
  loading,
  onInquireProject,
}: ProjectsSectionProps) {
  const prefersReduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<'All Projects' | ProjectCategory>(
    'All Projects'
  );
  const [activeTechTag, setActiveTechTag] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Dynamic tech stack tags ordered by frequency across portfolio items
  const availableTechTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) {
      for (const tech of p.technologies) {
        const clean = tech.trim();
        if (!clean) continue;
        counts.set(clean, (counts.get(clean) || 0) + 1);
      }
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 12)
      .map(([tag]) => tag);
  }, [projects]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === 'All Projects' || project.category === activeCategory;
      const matchesTag =
        !activeTechTag ||
        project.technologies.some((t) => t.toLowerCase() === activeTechTag.toLowerCase());
      const matchesQuery =
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesTag && matchesQuery;
    });
  }, [projects, activeCategory, activeTechTag, search]);

  const hasActiveFilters =
    activeCategory !== 'All Projects' || Boolean(activeTechTag) || Boolean(search.trim());

  const resetFilters = () => {
    setActiveCategory('All Projects');
    setActiveTechTag(null);
    setSearch('');
  };

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative overflow-hidden scroll-mt-[74px] border-b border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0A0C0A]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid opacity-25 dark:opacity-20 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,black,transparent_80%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-22 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">
              Portfolio
              <span aria-hidden="true" className="mx-2 text-slate-400">·</span>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Showing {filtered.length} of {projects.length}
              </span>
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08] text-balance">
              Selected Builds &amp;{' '}
              <span className="bg-gradient-to-r from-[#1D7E00] via-[#2BC900] to-[#1D7E00] dark:from-white dark:via-[#C6FFAB] dark:to-[#4DFF14] bg-clip-text text-transparent">
                Production Systems
              </span>
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-slate-600 dark:text-slate-400">
              Explore deployed platforms, applied AI tools, mobile applications, and accessible interfaces crafted for real-world impact.
            </p>
          </motion.div>

          <Link to="/admin?tab=projects" className="btn-secondary px-4 py-2.5 shrink-0">
            <Settings2 className="h-4 w-4" />
            Manage in Admin
          </Link>
        </div>

        {/* Filter, Search & Instant Tech Tag Toolbar */}
        <div className="space-y-4 mb-12">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#111411] p-1"
            >
              {PROJECT_FILTERS.map((option) => {
                const active = activeCategory === option;
                return (
                  <button
                    key={option}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setActiveCategory(option)}
                    className={cn(
                      'relative rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                      active
                        ? 'text-slate-900 dark:text-[#070C05]'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="projects-filter-indicator"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-white shadow-sm dark:bg-[#4DFF14] dark:shadow-[0_0_18px_-6px_rgba(77,255,20,0.85)]"
                      />
                    )}
                    <span className="relative z-10">{option}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-76 shrink-0">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects or tech stack…"
                aria-label="Search projects"
                className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#111411] pl-10 pr-9 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#1D7E00] dark:focus:border-[#4DFF14] focus:outline-none focus:ring-2 focus:ring-[#4DFF14]/25 transition-colors"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear project search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {availableTechTags.length > 0 && (
            <div
              role="group"
              aria-label="Filter projects by technology tag"
              className="flex flex-wrap items-center justify-between gap-4 pt-1 border-t border-slate-200/70 dark:border-white/[0.08]"
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Stack tags:
                </span>
                {availableTechTags.map((tag) => {
                  const selected = activeTechTag === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActiveTechTag((prev) => (prev === tag ? null : tag))}
                      className={cn(
                        'font-mono text-xs transition-all duration-150 cursor-pointer pb-0.5 border-b',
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

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D7E00] dark:text-[#5BFF24] hover:underline shrink-0 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                  Reset filters
                </button>
              )}
            </div>
          )}
        </div>

        {/* Portfolio Grid */}
        {loading && projects.length === 0 ? (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-96 animate-pulse rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#111411]"
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#111411] p-14 text-center">
            <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              No matching projects found
            </p>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
              Try clearing your search term, switching categories, or removing the active stack tag.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 btn-primary px-5 py-2.5 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, index) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={prefersReduced ? false : { opacity: 0, y: 24, rotateX: 8 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.42,
                    delay: Math.min(index * 0.05, 0.25),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Tilt3DCard
                    maxTilt={7}
                    className="group overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/60 dark:bg-[#111411] hover:border-[#1D7E00]/55 dark:hover:border-[#4DFF14]/65 hover:shadow-[0_22px_54px_-16px_rgba(29,126,0,0.2)] dark:hover:shadow-[0_26px_60px_-14px_rgba(77,255,20,0.3)]"
                  >
                    <div className="flex h-full flex-col">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`Inspect ${project.name} details`}
                        className="relative block aspect-[4/3] w-full overflow-hidden bg-slate-900 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4DFF14]"
                      >
                        <SafeImage
                          src={project.imageUrl}
                          alt={project.name}
                          fallbackTitle={project.name}
                          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0C0A]/80 via-[#0A0C0A]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                        />
                        <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-[#0A0C0A]/75 glass-surface px-3 py-1.5 text-xs font-semibold text-white opacity-0 translate-y-2 transition-all duration-250 group-hover:opacity-100 group-hover:translate-y-0">
                          <Eye className="h-3.5 w-3.5 text-[#5BFF24]" />
                          Case Study
                        </span>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] scale-x-0 origin-left bg-gradient-to-r from-[#4DFF14] via-[#C6FFAB] to-transparent transition-transform duration-300 group-hover:scale-x-100"
                        />
                      </button>

                      <div
                        className="flex flex-1 flex-col p-6"
                        style={prefersReduced ? undefined : { transform: 'translateZ(20px)' }}
                      >
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          <span>{project.category}</span>
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          <span
                            className={cn(
                              'font-medium',
                              project.status === 'Completed'
                                ? 'text-[#1D7E00] dark:text-[#5BFF24]'
                                : 'text-amber-600 dark:text-amber-400'
                            )}
                          >
                            {project.status}
                          </span>
                        </p>

                        <h3 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="text-left hover:text-[#1D7E00] dark:hover:text-[#5BFF24] transition-colors cursor-pointer"
                          >
                            {project.name}
                          </button>
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 flex-1 line-clamp-3">
                          {project.summary || project.description}
                        </p>

                        {project.impactMetric && (
                          <p className="mt-4 text-xs font-semibold text-[#1D7E00] dark:text-[#5BFF24]">
                            {project.impactMetric}
                          </p>
                        )}

                        {/* Clickable inline stack tags */}
                        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                          {project.technologies.map((tech, idx) => (
                            <span key={tech} className="inline-flex items-center gap-2">
                              {idx > 0 && <span aria-hidden="true">·</span>}
                              <button
                                type="button"
                                onClick={() =>
                                  setActiveTechTag((prev) => (prev === tech ? null : tech))
                                }
                                className={cn(
                                  'hover:text-[#1D7E00] dark:hover:text-[#5BFF24] transition-colors cursor-pointer',
                                  activeTechTag === tech &&
                                    'text-[#1D7E00] dark:text-[#5BFF24] font-semibold'
                                )}
                              >
                                {tech}
                              </button>
                            </span>
                          ))}
                        </div>

                        <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-2.5">
                          <div className="flex items-center gap-2">
                            {isSafeHref(project.liveDemoUrl) && (
                              <a
                                href={project.liveDemoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary px-3.5 py-2 text-xs"
                              >
                                Live Demo
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </a>
                            )}
                            {isSafeHref(project.githubUrl) && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-secondary px-3 py-2 text-xs"
                                aria-label={`${project.name} GitHub repository`}
                              >
                                <GithubIcon className="h-3.5 w-3.5" />
                                <span>Code</span>
                              </a>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-[#1D7E00] dark:hover:text-[#5BFF24] transition-colors cursor-pointer"
                          >
                            Details
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </Tilt3DCard>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Animated Project Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 glass-surface"
          >
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 16 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-200 dark:border-[#4DFF14]/30 bg-white dark:bg-[#111411] shadow-[0_28px_90px_rgba(0,0,0,0.65)]"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                <SafeImage
                  src={selectedProject.imageUrl}
                  alt={selectedProject.name}
                  fallbackTitle={selectedProject.name}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111411] via-transparent to-[#0A0C0A]/40"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-[#0A0C0A]/75 glass-surface text-white hover:border-[#4DFF14]/60 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-7 sm:p-8">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span>{selectedProject.category}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span className="text-[#1D7E00] dark:text-[#5BFF24]">
                    {selectedProject.status}
                  </span>
                </p>

                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white"
                >
                  {selectedProject.name}
                </h3>

                {selectedProject.impactMetric && (
                  <p className="mt-3 text-sm font-semibold text-[#1D7E00] dark:text-[#5BFF24]">
                    {selectedProject.impactMetric}
                  </p>
                )}

                <p className="mt-4 text-sm sm:text-base leading-[1.75] text-slate-600 dark:text-slate-300">
                  {selectedProject.description}
                </p>

                <div className="mt-6 pt-5 border-t border-slate-200 dark:border-white/10">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white mb-2">
                    Technology Stack
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {selectedProject.technologies.join(' · ')}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {isSafeHref(selectedProject.liveDemoUrl) && (
                    <a
                      href={selectedProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-dev-primary h-11 px-5 text-sm"
                    >
                      Open Live Demo
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {isSafeHref(selectedProject.githubUrl) && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary h-11 px-5 text-sm"
                    >
                      <GithubIcon className="h-4 w-4" />
                      View Source
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      const name = selectedProject.name;
                      setSelectedProject(null);
                      onInquireProject(name);
                    }}
                    className="btn-secondary h-11 px-5 text-sm cursor-pointer"
                  >
                    Build Something Similar
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
