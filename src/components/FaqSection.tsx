import { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, Minus, Plus, Search, X } from 'lucide-react';
import { scrollToSection } from '../lib/scroll.ts';
import { cn } from '../lib/utils.ts';

type FaqTag = 'All' | 'AI Solutions' | 'Process & Pricing' | 'Security & IP' | 'Support';

const FAQ_TAGS: FaqTag[] = [
  'All',
  'AI Solutions',
  'Process & Pricing',
  'Security & IP',
  'Support',
];

interface FaqItem {
  id: string;
  tag: Exclude<FaqTag, 'All'>;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-ai-services',
    tag: 'AI Solutions',
    question: 'What types of AI solutions does Halkar AI Developers build?',
    answer:
      'We design and ship practical, production-ready AI systems including conversational assistants (RAG over your own documents), workflow and support automation, predictive analytics dashboards, document extraction pipelines, and computer vision prototypes tailored to real business needs.',
  },
  {
    id: 'faq-somali-multilingual',
    tag: 'AI Solutions',
    question: 'Can you build AI and software solutions that support Somali and English?',
    answer:
      'Yes. Bilingual and multilingual experiences are a core focus of our work. We fine-tune prompts, retrieval pipelines, and user interfaces around Somali, English, and Arabic terminology so staff and customers interact naturally without awkward translations.',
  },
  {
    id: 'faq-timeline',
    tag: 'Process & Pricing',
    question: 'How long does a typical AI or software development project take?',
    answer:
      'Focused AI prototypes and internal automation tools generally take 3 to 5 weeks. Full-stack web or mobile platforms typically run 8 to 14 weeks from discovery through deployment, split into transparent weekly or bi-weekly milestones so you see working software early.',
  },
  {
    id: 'faq-consulting-process',
    tag: 'Process & Pricing',
    question: 'How do your consulting engagements and project pricing work?',
    answer:
      'Every engagement starts with a discovery session to map bottlenecks, evaluate data readiness, and define clear success metrics. Depending on your scope, we offer fixed-milestone project delivery, dedicated monthly engineering retainers, or advisory architecture audits.',
  },
  {
    id: 'faq-integration',
    tag: 'AI Solutions',
    question: 'Can you integrate AI into our existing databases, websites, or ERP systems?',
    answer:
      'Yes. We regularly connect custom AI models and automation workflows to existing REST/GraphQL APIs, PostgreSQL databases, CRM tools, WhatsApp/support channels, and internal web portals—without requiring you to replace software your team already relies on.',
  },
  {
    id: 'faq-security-ip',
    tag: 'Security & IP',
    question: 'How do you handle data privacy, security, and intellectual property?',
    answer:
      'Client data stays strictly separated and encrypted in transit, and we enforce role-based access control, input validation, and audit trails across backend APIs. Upon project completion, your organization retains full ownership of custom source code, designs, and deliverables.',
  },
  {
    id: 'faq-remote',
    tag: 'Support',
    question: 'Do you work with organizations outside Hargeisa and Somaliland?',
    answer:
      'Absolutely. While our headquarters and engineering workshops are based in Hargeisa, Somaliland, we partner remotely with startups, NGOs, and businesses across East Africa, the Middle East, Europe, and North America.',
  },
  {
    id: 'faq-support-training',
    tag: 'Support',
    question: 'Do you provide staff training and post-launch technical support?',
    answer:
      'Every project includes clear technical documentation, admin onboarding, and optional hands-on developer mentorship so your team can operate confidently. We also offer ongoing maintenance, model evaluation, performance monitoring, and feature iteration plans.',
  },
];

interface FaqSectionProps {
  className?: string;
}

export function FaqSection({ className }: FaqSectionProps = {}) {
  const prefersReduced = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [activeTag, setActiveTag] = useState<FaqTag>('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchesTag = activeTag === 'All' || item.tag === activeTag;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q);
      return matchesTag && matchesQuery;
    });
  }, [activeTag, search]);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className={cn('relative overflow-hidden scroll-mt-[74px]', className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(77,255,20,0.08),transparent_70%)] dark:bg-[radial-gradient(circle,rgba(77,255,20,0.11),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-22 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Intro Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start"
          >
            <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">
              Frequently Asked Questions
              <span aria-hidden="true" className="mx-2 text-slate-400">·</span>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {filtered.length}/{FAQ_ITEMS.length}
              </span>
            </p>
            <h2
              id="faq-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1]"
            >
              Answers About Our{' '}
              <span className="bg-gradient-to-r from-[#1D7E00] via-[#2BC900] to-[#1D7E00] dark:from-white dark:via-[#C6FFAB] dark:to-[#4DFF14] bg-clip-text text-transparent">
                AI &amp; Consulting Work
              </span>
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-[1.7] text-slate-600 dark:text-slate-400">
              Clear details on how we scope projects, protect client data, build bilingual AI systems, and support teams after launch.
            </p>

            {/* Instant FAQ Search */}
            <div className="relative mt-6">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search questions…"
                aria-label="Search frequently asked questions"
                className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0C0A] pl-10 pr-9 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#1D7E00] dark:focus:border-[#4DFF14] focus:outline-none focus:ring-2 focus:ring-[#4DFF14]/25 transition-colors"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear FAQ search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="group btn-dev-primary h-11 px-5 text-sm cursor-pointer"
              >
                <span>Ask a Question</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </motion.div>

          {/* Interactive Tag Filter & Accordion Column */}
          <div className="lg:col-span-8 space-y-5">
            <div
              role="tablist"
              aria-label="Filter FAQs by topic"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0C0A] p-1 w-fit"
            >
              {FAQ_TAGS.map((tag) => {
                const active = activeTag === tag;
                return (
                  <button
                    key={tag}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveTag(tag)}
                    className={cn(
                      'relative rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                      active
                        ? 'text-slate-900 dark:text-[#070C05]'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="faq-filter-indicator"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-slate-900/8 dark:bg-[#4DFF14] dark:shadow-[0_0_18px_-6px_rgba(77,255,20,0.8)]"
                      />
                    )}
                    <span className="relative z-10">{tag}</span>
                  </button>
                );
              })}
            </div>

            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0C0A] p-10 text-center">
                <p className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  No matching questions found
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTag('All');
                    setSearch('');
                  }}
                  className="mt-4 btn-secondary px-4 py-2 text-xs cursor-pointer"
                >
                  Reset FAQ Filters
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {filtered.map((item, idx) => {
                  const isOpen = openId === item.id;
                  const panelId = `${item.id}-panel`;
                  return (
                    <motion.div
                      key={item.id}
                      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.35,
                        delay: Math.min(idx * 0.04, 0.2),
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className={cn(
                        'relative overflow-hidden rounded-2xl border transition-all duration-250',
                        isOpen
                          ? 'border-[#1D7E00]/50 bg-white dark:border-[#4DFF14]/50 dark:bg-[#0A0C0A] dark:shadow-[0_0_28px_-14px_rgba(77,255,20,0.45)]'
                          : 'border-slate-200 bg-white/85 hover:border-slate-300 dark:border-white/10 dark:bg-[#0A0C0A]/70 dark:hover:border-[#4DFF14]/35'
                      )}
                    >
                      {isOpen && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-[#4DFF14] via-[#5BFF24] to-[#1D7E00]"
                        />
                      )}
                      <h3>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggle(item.id)}
                          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DFF14] rounded-2xl"
                        >
                          <div>
                            <p className="text-[11px] font-medium text-[#1D7E00] dark:text-[#5BFF24] mb-1">
                              {item.tag}
                            </p>
                            <span
                              className={cn(
                                'font-display text-base sm:text-[17px] font-semibold leading-snug transition-colors',
                                isOpen
                                  ? 'text-slate-900 dark:text-white'
                                  : 'text-slate-900/90 dark:text-white/90'
                              )}
                            >
                              {item.question}
                            </span>
                          </div>
                          <span
                            aria-hidden="true"
                            className={cn(
                              'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all duration-200',
                              isOpen
                                ? 'bg-[#1D7E00]/10 text-[#1D7E00] dark:bg-[#4DFF14]/15 dark:text-[#5BFF24]'
                                : 'text-slate-500 dark:text-slate-400'
                            )}
                          >
                            {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                          </span>
                        </button>
                      </h3>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="px-6 pb-5 text-sm sm:text-[15px] leading-[1.75] text-slate-600 dark:text-slate-300 max-w-[68ch]">
                              {item.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
