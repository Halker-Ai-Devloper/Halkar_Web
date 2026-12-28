import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, X } from 'lucide-react';
import { useSite } from '../contexts/SiteContext.tsx';
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts';
import { ServiceIcon } from '../components/ServiceIcon.tsx';
import type { ServiceItem } from '../types/index.ts';

export function ServicesPage() {
  const { data, loading } = useSite();
  const [selected, setSelected] = useState<ServiceItem | null>(null);

  useDocumentMeta(
    'Services',
    'Explore all 10 technology services from HALKAR AI DEVELOPERS including AI development, web and mobile engineering, UI/UX design, automation, and training.'
  );

  const services = data?.services || [];

  return (
    <div>
      <section className="border-b border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#111411]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">Our Services</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white max-w-3xl">
            End-to-End AI, Software & Digital Solutions
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
            From applied machine learning and full-stack engineering to IT support, research, and technical training, we help teams solve complex problems with dependable technology.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        {loading && services.length === 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-64 animate-pulse rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#111411]"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411] p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D7E00]/55 dark:hover:border-[#4DFF14]/55"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1D7E00]/10 text-[#1D7E00] dark:bg-[#4DFF14]/15 dark:text-[#5BFF24]">
                      <ServiceIcon name={service.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      {service.number}
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-xl font-semibold text-slate-900 dark:text-white">
                    {service.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100 dark:border-white/10 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSelected(service)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D7E00] dark:text-[#5BFF24] hover:underline cursor-pointer"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Service Detail Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 glass-surface"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411] p-7 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#1D7E00]/10 text-[#1D7E00] dark:bg-[#4DFF14]/15 dark:text-[#5BFF24]">
                <ServiceIcon name={selected.icon} className="h-6 w-6" />
              </span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close service details"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-5 font-mono text-xs text-slate-400 tabular-nums">
              Service {selected.number}
            </p>
            <h2
              id="service-modal-title"
              className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white"
            >
              {selected.title}
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {selected.fullDescription}
            </p>

            {selected.deliverables.length > 0 && (
              <div className="mt-6 pt-5 border-t border-slate-200 dark:border-white/10">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
                  Key Deliverables
                </h3>
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {selected.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#1D7E00] dark:text-[#5BFF24]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to={`/contact?subject=${encodeURIComponent(`Inquiry: ${selected.title}`)}`}
                className="btn-primary px-5 py-2.5"
              >
                Request This Service
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="btn-secondary px-5 py-2.5"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
