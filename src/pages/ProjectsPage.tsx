import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search, Settings2 } from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons.tsx';
import { useSite } from '../contexts/SiteContext.tsx';
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts';
import { SafeImage } from '../components/SafeImage.tsx';
import { cn, isSafeHref } from '../lib/utils.ts';
import type { ProjectCategory } from '../types/index.ts';

const FILTER_OPTIONS: ('All Projects' | ProjectCategory)[] = [
  'All Projects',
  'AI & Machine Learning',
  'Web Development',
  'Mobile Applications',
  'UI/UX Design',
];

export function ProjectsPage() {
  const { data, loading } = useSite();
  const [activeCategory, setActiveCategory] = useState<'All Projects' | ProjectCategory>('All Projects');
  const [search, setSearch] = useState('');

  useDocumentMeta(
    'Projects',
    'Browse completed and ongoing AI, web, mobile, and UI/UX projects engineered by HALKAR AI DEVELOPERS.'
  );

  const filtered = useMemo(() => {
    const items = data?.projects || [];
    const q = search.trim().toLowerCase();
    return items.filter((project) => {
      const matchesCategory =
        activeCategory === 'All Projects' || project.category === activeCategory;
      const matchesQuery =
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [data?.projects, activeCategory, search]);

  return (
    <div>
      <section className="border-b border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#111411]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">Portfolio</p>
              <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
                Completed & Ongoing Projects
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
                Explore platforms, applied AI systems, mobile applications, and accessible design systems built for real-world impact.
              </p>
            </div>
            <Link
              to="/admin?tab=projects"
              className="btn-secondary px-4 py-2.5 shrink-0"
            >
              <Settings2 className="h-4 w-4" />
              Manage in Admin
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Filter Bar & Search */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-10">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 dark:bg-[#111411] p-1 border border-slate-200 dark:border-white/10"
          >
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option}
                role="tab"
                aria-selected={activeCategory === option}
                type="button"
                onClick={() => setActiveCategory(option)}
                className={cn(
                  'rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                  activeCategory === option
                    ? 'bg-white dark:bg-[#4DFF14] text-slate-900 dark:text-[#070C05] font-semibold shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                )}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects or stack…"
              aria-label="Search projects"
              className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411] pl-9 pr-3 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#1D7E00] dark:focus:border-[#4DFF14] focus:outline-none focus:ring-2 focus:ring-[#4DFF14]/25"
            />
          </div>
        </div>

        {loading && !data ? (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-96 animate-pulse rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#111411]"
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#111411] p-12 text-center">
            <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              No matching projects found
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Try clearing your search term or selecting a different project category.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All Projects');
                setSearch('');
              }}
              className="mt-5 btn-primary px-4 py-2"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <article
                key={project.id}
                className="flex flex-col overflow-hidden card-glow rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411] hover:border-[#1D7E00]/55 dark:hover:border-[#4DFF14]/55"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-900">
                  <SafeImage
                    src={project.imageUrl}
                    alt={project.name}
                    fallbackTitle={project.name}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    <span>{project.category}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{project.status}</span>
                  </p>
                  <h2 className="mt-2 font-display text-xl font-semibold text-slate-900 dark:text-white">
                    {project.name}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 flex-1">
                    {project.description}
                  </p>
                  {project.impactMetric && (
                    <p className="mt-4 text-xs font-medium text-[#1D7E00] dark:text-[#5BFF24]">
                      {project.impactMetric}
                    </p>
                  )}
                  <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                    {project.technologies.join(' · ')}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-white/10 flex flex-wrap items-center gap-2.5">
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
                        className="btn-secondary px-3.5 py-2 text-xs"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
