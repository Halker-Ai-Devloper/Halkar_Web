import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { cn, getInitials } from '../lib/utils.ts';

interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  organization: string;
  engagement: string;
  outcome: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Halkar AI Developers replaced three disconnected spreadsheets with a custom AI-assisted customer inquiry portal. Our support team now resolves routine Somali and English requests in minutes instead of waiting until the next business day.',
    name: 'Cabdiraxmaan Maxamed Cilmi',
    role: 'Head of Digital Operations',
    organization: 'Maroodi Telecom Services',
    engagement: 'AI Customer Assistant',
    outcome: '62% faster average ticket response',
  },
  {
    id: 't2',
    quote:
      'From initial architecture discovery to deployment, their engineers delivered a clean, reliable web platform that our staff actually enjoy using. Every milestone was clearly communicated, thoroughly documented, and delivered on schedule.',
    name: 'Hodan Cabdi Warsame',
    role: 'Product Director',
    organization: 'Somaliland Health Network',
    engagement: 'Web Platform & Data Analytics',
    outcome: '14 clinics unified in 10 weeks',
  },
  {
    id: 't3',
    quote:
      'Working with Halkar transformed how our logistics team forecasts demand and tracks shipments across Hargeisa and Berbera. Their mobile-first design works smoothly even on variable field connections.',
    name: 'Faysal Axmed Jaamac',
    role: 'Operations Manager',
    organization: 'HornLink Logistics',
    engagement: 'Mobile App & Automation',
    outcome: '38% reduction in manual dispatch hours',
  },
  {
    id: 't4',
    quote:
      'Beyond building our internal reporting tools, the Halkar team mentored our junior developers through hands-on code reviews and TypeScript workshops. That knowledge transfer gave us lasting ownership of our platform.',
    name: 'Naciima Yuusuf Xasan',
    role: 'Engineering Lead',
    organization: 'East Africa Commerce Lab',
    engagement: 'Software Consulting & Training',
    outcome: '9 engineers trained to production',
  },
];

interface TestimonialsCarouselProps {
  className?: string;
  cardClassName?: string;
}

export function TestimonialsCarousel({ className, cardClassName }: TestimonialsCarouselProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const count = TESTIMONIALS.length;
  const current = TESTIMONIALS[index];

  const goTo = useCallback(
    (next: number) => {
      const normalized = ((next % count) + count) % count;
      setDirection(next > index ? 1 : -1);
      setIndex(normalized);
    },
    [count, index]
  );

  const handleNext = useCallback(() => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % count);
  }, [count]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % count);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused, count]);

  return (
    <section
      aria-label="Client testimonials"
      className={cn(
        'border-y border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-[#111411]',
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">
              Partner Feedback
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Trusted by Technology Partners &amp; Leaders
            </h2>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="btn-dev h-10 w-10 p-0"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="btn-dev h-10 w-10 p-0"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          className={cn(
            'relative overflow-hidden rounded-3xl border border-slate-200 dark:border-[#4DFF14]/20 bg-white dark:bg-[#0A0C0A] p-7 sm:p-10 lg:p-12 shadow-[0_12px_40px_-20px_rgba(10,12,10,0.12)] dark:shadow-[0_20px_50px_-24px_rgba(0,0,0,0.8)]',
            cardClassName
          )}
        >
          {/* Subtle ambient lime glow inside card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#4DFF14]/[0.08] blur-3xl"
          />

          <div className="relative min-h-[250px] sm:min-h-[220px] flex flex-col justify-between">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -28 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <Quote
                    aria-hidden="true"
                    className="h-8 w-8 text-[#1D7E00] dark:text-[#4DFF14]/85"
                  />
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span>{current.engagement}</span>
                    <span aria-hidden="true" className="mx-2">·</span>
                    <span className="text-[#1D7E00] dark:text-[#5BFF24]">
                      {current.outcome}
                    </span>
                  </p>
                </div>

                <blockquote className="font-display text-lg sm:text-2xl font-medium leading-[1.45] text-slate-900 dark:text-slate-50 max-w-4xl">
                  “{current.quote}”
                </blockquote>

                <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#1D7E00]/25 dark:border-[#4DFF14]/35 bg-[#1D7E00]/10 dark:bg-[#4DFF14]/12 font-display text-sm font-bold text-[#1D7E00] dark:text-[#5BFF24]">
                      {getInitials(current.name)}
                    </span>
                    <div>
                      <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                        {current.name}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {current.role}
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        {current.organization}
                      </p>
                    </div>
                  </div>

                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Clickable progress indicators */}
          <div
            role="tablist"
            aria-label="Choose testimonial"
            className="mt-7 flex items-center gap-2"
          >
            {TESTIMONIALS.map((item, i) => {
              const active = i === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`View testimonial from ${item.name}`}
                  onClick={() => goTo(i)}
                  className={cn(
                    'h-1.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DFF14] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0A0C0A]',
                    active
                      ? 'w-10 bg-[#1D7E00] dark:bg-[#4DFF14] dark:shadow-[0_0_12px_rgba(77,255,20,0.75)]'
                      : 'w-4 bg-slate-300 hover:bg-slate-400 dark:bg-white/15 dark:hover:bg-white/35'
                  )}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
