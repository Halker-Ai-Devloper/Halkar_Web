import { useEffect, useState, type FormEvent } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon, YoutubeIcon } from '../components/SocialIcons.tsx';
import { useSite } from '../contexts/SiteContext.tsx';
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts';
import { SafeImage } from '../components/SafeImage.tsx';
import { ServiceIcon } from '../components/ServiceIcon.tsx';
import { AboutSection } from '../components/AboutSection.tsx';
import { ServicesSection } from '../components/ServicesSection.tsx';
import { ProjectsSection } from '../components/ProjectsSection.tsx';
import { TestimonialsCarousel } from '../components/TestimonialsCarousel.tsx';
import { FaqSection } from '../components/FaqSection.tsx';
import { OfficeMap } from '../components/OfficeMap.tsx';
import { Tilt3DCard } from '../components/Tilt3DCard.tsx';
import { apiRequest, ApiError } from '../lib/api.ts';
import { scrollToSection } from '../lib/scroll.ts';
import { cn, formatDate, isSafeHref } from '../lib/utils.ts';
import type { ServiceItem } from '../types/index.ts';

const CONTACT_TOPICS = [
  'AI Development',
  'Web / Mobile App',
  'UI/UX Design',
  'AI Consulting',
  'Training',
];

const COMMUNITY_PILLARS = [
  {
    Icon: Code2,
    title: 'Developer Collaboration',
    description:
      'Open-source repositories, peer code reviews, and collaborative problem-solving across frontend, backend, and AI tracks.',
  },
  {
    Icon: Users,
    title: 'Workshops & Meetups',
    description:
      'Monthly hands-on sessions in Hargeisa covering applied AI, TypeScript engineering, cloud operations, and product design.',
  },
  {
    Icon: Trophy,
    title: 'Hackathons',
    description:
      'Focused weekend sprints where developers, designers, and researchers prototype practical solutions for local challenges.',
  },
  {
    Icon: GraduationCap,
    title: 'Training & Mentorship',
    description:
      'Structured cohorts and 1-on-1 mentorship guiding students and early-career engineers into production delivery.',
  },
];

const INITIAL_COMMUNITY_FORM = {
  fullName: '',
  email: '',
  roleInterest: 'AI & Machine Learning',
  experienceLevel: 'Intermediate' as 'Beginner' | 'Intermediate' | 'Advanced',
  portfolioUrl: '',
  motivation: '',
};

interface OnePageSiteProps {
  initialSection?: string;
}

export function OnePageSite({ initialSection }: OnePageSiteProps) {
  const { data, loading } = useSite();
  const prefersReduced = useReducedMotion();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const settings = data?.settings;

  // Services modal state
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  // Community application form state
  const [communityForm, setCommunityForm] = useState(INITIAL_COMMUNITY_FORM);
  const [communitySubmitting, setCommunitySubmitting] = useState(false);
  const [communityError, setCommunityError] = useState<string | null>(null);
  const [communitySuccess, setCommunitySuccess] = useState<string | null>(null);

  // Contact form state
  const [contactForm, setContactForm] = useState({
    fullName: '',
    email: '',
    subject: searchParams.get('subject') || '',
    message: '',
  });
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSuccess, setContactSuccess] = useState<string | null>(null);

  useDocumentMeta(
    'Empowering Innovation Through Technology',
    settings?.brandMessage ||
      'Welcome to Halkar AI Developers! Solve your technology challenges, save valuable time, and build a smarter digital future.'
  );

  // Pre-fill contact subject when URL query param changes
  useEffect(() => {
    const subjectParam = searchParams.get('subject');
    if (subjectParam) {
      setContactForm((prev) => ({ ...prev, subject: subjectParam }));
    }
  }, [searchParams]);

  // Scroll to target section when routed via /about, /services, state.scrollTo, or #hash
  useEffect(() => {
    const stateTarget = (location.state as { scrollTo?: string } | null)?.scrollTo;
    const hashTarget = location.hash ? location.hash.replace(/^#/, '') : '';
    const target = stateTarget || hashTarget || initialSection;

    if (target) {
      const timer = window.setTimeout(() => {
        scrollToSection(target, 'smooth');
      }, 60);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [initialSection, location.state, location.hash, location.key]);

  // Listen for Cmd+K GlobalSearchModal service selection event
  useEffect(() => {
    const onOpenService = (e: Event) => {
      const serviceId = (e as CustomEvent<string>).detail;
      const found = (data?.services || []).find((s) => s.id === serviceId);
      if (found) {
        setSelectedService(found);
      }
    };
    window.addEventListener('halkar:open-service', onOpenService);
    return () => window.removeEventListener('halkar:open-service', onOpenService);
  }, [data?.services]);

  // Close service detail modal on Escape
  useEffect(() => {
    if (!selectedService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedService]);

  const services = data?.services || [];
  const projects = data?.projects || [];

  const socials = [
    { label: 'GitHub', href: settings?.socialLinks.github || '', Icon: GithubIcon },
    { label: 'LinkedIn', href: settings?.socialLinks.linkedin || '', Icon: LinkedinIcon },
    { label: 'X / Twitter', href: settings?.socialLinks.twitter || '', Icon: TwitterIcon },
    { label: 'YouTube', href: settings?.socialLinks.youtube || '', Icon: YoutubeIcon },
  ].filter((s) => isSafeHref(s.href));

  const handleRequestService = (service: ServiceItem) => {
    setSelectedService(null);
    setContactForm((prev) => ({
      ...prev,
      subject: `Inquiry: ${service.title}`,
    }));
    window.setTimeout(() => scrollToSection('contact'), 40);
  };

  const handleInquireProject = (projectName: string) => {
    setContactForm((prev) => ({
      ...prev,
      subject: `Project Inquiry: Similar to ${projectName}`,
    }));
    window.setTimeout(() => scrollToSection('contact'), 40);
  };

  const handleCommunitySubmit = async (e: FormEvent) => {
    e.preventDefault();
    setCommunityError(null);
    setCommunitySuccess(null);
    setCommunitySubmitting(true);
    try {
      const res = await apiRequest<{ message: string }>('/api/community/apply', {
        method: 'POST',
        body: communityForm,
      });
      setCommunitySuccess(res.message);
      setCommunityForm(INITIAL_COMMUNITY_FORM);
    } catch (err) {
      if (err instanceof ApiError) {
        setCommunityError(err.message);
      } else {
        setCommunityError('Unable to submit your application right now. Please try again.');
      }
    } finally {
      setCommunitySubmitting(false);
    }
  };

  const handleContactSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setContactError(null);
    setContactSuccess(null);
    setContactSubmitting(true);
    try {
      const res = await apiRequest<{ message: string }>('/api/contact', {
        method: 'POST',
        body: contactForm,
      });
      setContactSuccess(res.message);
      setContactForm({ fullName: '', email: '', subject: '', message: '' });
    } catch (err) {
      if (err instanceof ApiError) {
        setContactError(err.message);
      } else {
        setContactError('Unable to send your message right now. Please try again.');
      }
    } finally {
      setContactSubmitting(false);
    }
  };

  return (
    <div>
      {/* 1. HOME / HERO */}
      <section
        id="home"
        className="relative overflow-hidden border-b border-slate-200/80 dark:border-[#4DFF14]/15 bg-[#F7FAF6] text-slate-900 dark:bg-[#0A0C0A] dark:text-white transition-colors duration-300"
      >
        <motion.img
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
          src="/images/hero-ai-backdrop.jpg"
          alt="HALKAR AI DEVELOPERS futuristic technology headquarters"
          referrerPolicy="no-referrer"
          className="hero-lime-photo pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-28 dark:opacity-88"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F7FAF6]/95 via-[#F7FAF6]/82 to-[#F7FAF6]/38 dark:from-[#0A0C0A]/96 dark:via-[#0A0C0A]/82 dark:to-[#0A0C0A]/32 transition-colors duration-300"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white via-transparent to-[#F7FAF6]/65 dark:from-[#0A0C0A] dark:via-transparent dark:to-[#0A0C0A]/58 transition-colors duration-300"
        />
        <div
          aria-hidden="true"
          className="lime-breathe pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_48%_at_20%_30%,rgba(77,255,20,0.16),transparent_70%)] dark:bg-[radial-gradient(ellipse_55%_48%_at_20%_30%,rgba(77,255,20,0.22),transparent_70%)]"
        />

        <div className="relative mx-auto flex min-h-[600px] lg:min-h-[680px] max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8"
            >
              <p className="text-sm font-medium tracking-wide text-[#1D7E00] dark:text-[#5BFF24] mb-5">
                {settings?.slogan || 'Empowering Innovation Through Technology'}
                <span aria-hidden="true" className="mx-2.5 text-slate-400 dark:text-white/35">·</span>
                <span className="text-slate-600 dark:text-slate-300 font-normal">
                  {settings?.location || 'Hargeisa, Somaliland'}
                </span>
              </p>

              <h1 className="font-display font-bold tracking-tight text-slate-900 dark:text-white text-[clamp(2.4rem,5vw,4.25rem)] leading-[1.06] text-balance max-w-3xl">
                {settings?.heroHeadline &&
                settings.heroHeadline !==
                  'Building Tomorrow Through Artificial Intelligence & Technology.' ? (
                  settings.heroHeadline
                ) : (
                  <>
                    Building Tomorrow Through{' '}
                    <span className="bg-gradient-to-r from-[#1D7E00] via-[#2BC900] to-[#1D7E00] dark:from-[#FFFFFF] dark:via-[#C6FFAB] dark:to-[#4DFF14] bg-clip-text text-transparent dark:drop-shadow-[0_0_24px_rgba(77,255,20,0.22)]">
                      Artificial Intelligence
                    </span>{' '}
                    &amp; Technology.
                  </>
                )}
              </h1>

              <p className="mt-6 text-base sm:text-lg leading-[1.7] text-slate-600 dark:text-slate-200/90 max-w-2xl">
                {settings?.heroDescription ||
                  'We transform innovative ideas into powerful digital solutions through artificial intelligence, software engineering, and modern technologies.'}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollToSection('services')}
                  className="group btn-dev-primary h-12 px-7 text-sm cursor-pointer"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('community')}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-300/90 bg-white/85 px-6 text-sm font-semibold text-slate-900 glass-surface shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D7E00]/65 hover:bg-white hover:text-[#1D7E00] dark:border-white/20 dark:bg-white/[0.06] dark:text-white dark:shadow-none dark:hover:border-[#4DFF14]/70 dark:hover:bg-[#4DFF14]/[0.1] dark:hover:text-white dark:hover:shadow-[0_0_24px_-6px_rgba(77,255,20,0.52)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4DFF14] whitespace-nowrap cursor-pointer"
                >
                  Join Our Community
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 lg:flex lg:justify-end"
            >
              <div className="w-full max-w-sm rounded-2xl border border-slate-200/90 bg-white/82 dark:border-[#4DFF14]/22 dark:bg-[#0A0C0A]/70 glass-surface p-6 shadow-[0_18px_44px_rgba(10,12,10,0.08)] dark:shadow-[0_18px_48px_rgba(0,0,0,0.55)] transition-colors duration-300">
                <p className="text-xs font-semibold tracking-wide text-[#1D7E00] dark:text-[#5BFF24] mb-2">
                  HALKAR AI DEVELOPERS
                </p>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-200/90">
                  {settings?.brandMessage ||
                    'Welcome to Halkar AI Developers! Solve your technology challenges, save valuable time, and build a smarter digital future.'}
                </p>
                <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500 dark:text-slate-300/80">
                    AI · Web · Mobile · Research
                  </span>
                  <button
                    type="button"
                    onClick={() => scrollToSection('projects')}
                    className="group inline-flex items-center gap-1 text-xs font-semibold text-[#1D7E00] hover:text-slate-900 dark:text-[#5BFF24] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    View Work
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Highlights Strip */}
      <section className="border-b border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-[#111411]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tabular-nums">
                {data?.services.length || 10}
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Core technology services
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tabular-nums">
                {data?.projects.length || 6}
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Active &amp; completed projects
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tabular-nums">
                420+
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Community builders reached
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white tabular-nums">
                6
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Core innovation principles
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT US — 3D Interactive Showcase */}
      <AboutSection
        mission={settings?.mission}
        vision={settings?.vision}
        location={settings?.location || 'Hargeisa, Somaliland'}
      />

      {/* 3. SERVICES — Interactive 3D Bento Showcase */}
      <ServicesSection
        services={services}
        loading={loading}
        onSelectService={setSelectedService}
      />

      {/* 4. PORTFOLIO — 3D Filterable Showcase & Case Study Modal */}
      <ProjectsSection
        projects={projects}
        loading={loading}
        onInquireProject={handleInquireProject}
      />

      {/* 5. COMMUNITY */}
      <section
        id="community"
        className="scroll-mt-[74px] border-b border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-[#111411]"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">Our Community</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                Learn, Collaborate &amp; Build Together
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                A growing network of software developers, AI enthusiasts, designers, students, and technology innovators advancing digital excellence in Somaliland and beyond.
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('join-community-form')}
                className="mt-7 btn-primary px-6 py-3 cursor-pointer"
              >
                Apply to Join
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
              <SafeImage
                src="/images/community-hackathon.jpg"
                alt="Halkar AI Developers community workshop and hackathon"
                fallbackTitle="Halkar Developer Community"
                className="h-full min-h-[280px] w-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {COMMUNITY_PILLARS.map(({ Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0C0A] p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1D7E00]/10 text-[#1D7E00] dark:bg-[#4DFF14]/15 dark:text-[#5BFF24]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {description}
                </p>
              </div>
            ))}
          </div>

          {(data?.events || []).length > 0 && (
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">
                Upcoming Workshops, Hackathons &amp; Cohorts
              </h3>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {(data?.events || []).map((event) => (
                  <article
                    key={event.id}
                    className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0C0A] p-7"
                  >
                    <p className="text-xs text-[#1D7E00] dark:text-[#5BFF24] font-medium">
                      {event.type}
                      {event.registrationOpen ? (
                        <>
                          <span aria-hidden="true" className="mx-1.5 text-slate-400">·</span>
                          <span className="text-emerald-600 dark:text-emerald-400">
                            Registration Open
                          </span>
                        </>
                      ) : null}
                    </p>
                    <h4 className="mt-2 font-display text-xl font-semibold text-slate-900 dark:text-white">
                      {event.title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {event.description}
                    </p>
                    <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatDate(event.date)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        {event.location}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Join Our Community Form */}
          <div
            id="join-community-form"
            className="scroll-mt-[88px] rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0C0A] p-7 sm:p-10"
          >
            <div className="max-w-2xl mb-7">
              <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">
                Application Form
              </p>
              <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Join Our Community
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Tell us about your interests and experience. Our community coordinators review applications weekly and invite accepted members to upcoming cohorts.
              </p>
            </div>

            {communitySuccess && (
              <div
                role="status"
                className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                <span>{communitySuccess}</span>
              </div>
            )}

            {communityError && (
              <div
                role="alert"
                className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-300"
              >
                {communityError}
              </div>
            )}

            <form onSubmit={handleCommunitySubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="comm-fullName"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="comm-fullName"
                    type="text"
                    required
                    value={communityForm.fullName}
                    onChange={(e) =>
                      setCommunityForm({ ...communityForm, fullName: e.target.value })
                    }
                    placeholder="Your full name"
                    className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0A0C0A] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#1D7E00] dark:focus:border-[#4DFF14] focus:outline-none focus:ring-2 focus:ring-[#4DFF14]/25"
                  />
                </div>
                <div>
                  <label
                    htmlFor="comm-email"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="comm-email"
                    type="email"
                    required
                    value={communityForm.email}
                    onChange={(e) =>
                      setCommunityForm({ ...communityForm, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0A0C0A] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#1D7E00] dark:focus:border-[#4DFF14] focus:outline-none focus:ring-2 focus:ring-[#4DFF14]/25"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="comm-role"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                  >
                    Primary Track
                  </label>
                  <select
                    id="comm-role"
                    value={communityForm.roleInterest}
                    onChange={(e) =>
                      setCommunityForm({ ...communityForm, roleInterest: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0A0C0A] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#1D7E00] dark:focus:border-[#4DFF14] focus:outline-none focus:ring-2 focus:ring-[#4DFF14]/25"
                  >
                    <option value="AI & Machine Learning">AI &amp; Machine Learning</option>
                    <option value="Web Application Development">Web Application Development</option>
                    <option value="Mobile Application Development">Mobile Application Development</option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="Research & Innovation">Research &amp; Innovation</option>
                    <option value="IT & Cloud Infrastructure">IT &amp; Cloud Infrastructure</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="comm-exp"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                  >
                    Experience Level
                  </label>
                  <select
                    id="comm-exp"
                    value={communityForm.experienceLevel}
                    onChange={(e) =>
                      setCommunityForm({
                        ...communityForm,
                        experienceLevel: e.target.value as 'Beginner' | 'Intermediate' | 'Advanced',
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0A0C0A] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#1D7E00] dark:focus:border-[#4DFF14] focus:outline-none focus:ring-2 focus:ring-[#4DFF14]/25"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="comm-portfolio"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                  >
                    Portfolio / GitHub (optional)
                  </label>
                  <input
                    id="comm-portfolio"
                    type="url"
                    value={communityForm.portfolioUrl}
                    onChange={(e) =>
                      setCommunityForm({ ...communityForm, portfolioUrl: e.target.value })
                    }
                    placeholder="https://github.com/username"
                    className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0A0C0A] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#1D7E00] dark:focus:border-[#4DFF14] focus:outline-none focus:ring-2 focus:ring-[#4DFF14]/25"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="comm-motivation"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                >
                  Why would you like to join?
                </label>
                <textarea
                  id="comm-motivation"
                  required
                  rows={3}
                  minLength={10}
                  value={communityForm.motivation}
                  onChange={(e) =>
                    setCommunityForm({ ...communityForm, motivation: e.target.value })
                  }
                  placeholder="Share your goals, projects you'd like to build, or what you hope to learn…"
                  className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0A0C0A] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#1D7E00] dark:focus:border-[#4DFF14] focus:outline-none focus:ring-2 focus:ring-[#4DFF14]/25"
                />
              </div>

              <button
                type="submit"
                disabled={communitySubmitting}
                className="btn-primary px-6 py-3 cursor-pointer"
              >
                {communitySubmitting ? 'Submitting Application…' : 'Submit Community Application'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <div id="testimonials" className="scroll-mt-[74px]">
        <TestimonialsCarousel
          className="bg-white dark:bg-[#0A0C0A]"
          cardClassName="bg-slate-50/80 dark:bg-[#111411]"
        />
      </div>

      {/* 9. FAQ */}
      <FaqSection className="bg-slate-50/70 dark:bg-[#111411] border-b border-slate-200/80 dark:border-white/10" />

      {/* 10. CONTACT US */}
      <section
        id="contact"
        className="relative overflow-hidden scroll-mt-[74px] bg-white dark:bg-[#0A0C0A]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-tech-grid opacity-30 dark:opacity-20 [mask-image:radial-gradient(ellipse_75%_55%_at_50%_15%,black,transparent_85%)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-22 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl mb-12"
          >
            <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">
              Contact Us
              <span aria-hidden="true" className="mx-2 text-slate-400">·</span>
              <span className="text-slate-500 dark:text-slate-400 font-normal">
                Direct Engineering Team
              </span>
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              Start a{' '}
              <span className="bg-gradient-to-r from-[#1D7E00] via-[#2BC900] to-[#1D7E00] dark:from-white dark:via-[#C6FFAB] dark:to-[#4DFF14] bg-clip-text text-transparent">
                Conversation
              </span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Reach out to discuss software engineering, artificial intelligence projects, workshops, partnerships, or technical training.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Form */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 rounded-3xl border border-slate-200 dark:border-[#4DFF14]/20 bg-slate-50/75 dark:bg-[#111411] p-7 sm:p-10 shadow-[0_20px_50px_rgba(10,12,10,0.05)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
            >
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Send Us a Message
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Choose a quick topic below or describe your goals directly — every inquiry reaches our team inbox.
              </p>

              {/* Quick inquiry topic buttons */}
              <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Quick inquiry topics">
                {CONTACT_TOPICS.map((topic) => {
                  const isActive = contactForm.subject.toLowerCase().includes(topic.toLowerCase());
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() =>
                        setContactForm((prev) => ({
                          ...prev,
                          subject: `Inquiry: ${topic}`,
                        }))
                      }
                      className={cn(
                        'rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer',
                        isActive
                          ? 'border-[#1D7E00] bg-[#1D7E00] text-white dark:border-[#4DFF14] dark:bg-[#4DFF14] dark:text-[#070C05] dark:shadow-[0_0_16px_-4px_rgba(77,255,20,0.7)]'
                          : 'border-slate-200 dark:border-white/12 bg-white dark:bg-[#0A0C0A] text-slate-600 dark:text-slate-300 hover:border-[#1D7E00]/60 hover:text-[#1D7E00] dark:hover:border-[#4DFF14]/60 dark:hover:text-[#5BFF24]'
                      )}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                {contactSuccess && (
                  <motion.div
                    key="contact-success"
                    role="status"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                    <span>{contactSuccess}</span>
                  </motion.div>
                )}

                {contactError && (
                  <motion.div
                    key="contact-error"
                    role="alert"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="mt-6 rounded-xl border border-red-500/35 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-300"
                  >
                    {contactError}
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleContactSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={contactForm.fullName}
                      onChange={(e) => setContactForm({ ...contactForm, fullName: e.target.value })}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0A0C0A] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#1D7E00] dark:focus:border-[#4DFF14] focus:outline-none focus:ring-2 focus:ring-[#4DFF14]/25 transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0A0C0A] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#1D7E00] dark:focus:border-[#4DFF14] focus:outline-none focus:ring-2 focus:ring-[#4DFF14]/25 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    placeholder="How can we help?"
                    className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0A0C0A] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#1D7E00] dark:focus:border-[#4DFF14] focus:outline-none focus:ring-2 focus:ring-[#4DFF14]/25 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    minLength={10}
                    rows={5}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="Tell us about your project timeline, goals, or question…"
                    className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0A0C0A] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#1D7E00] dark:focus:border-[#4DFF14] focus:outline-none focus:ring-2 focus:ring-[#4DFF14]/25 transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={contactSubmitting}
                  className="group btn-dev-primary h-12 px-7 text-sm cursor-pointer disabled:opacity-60"
                >
                  <span>{contactSubmitting ? 'Sending Message…' : 'Send Message'}</span>
                  {!contactSubmitting && (
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  )}
                </button>
              </form>
            </motion.div>

            {/* Direct Info & Map */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 space-y-6"
            >
              <Tilt3DCard
                maxTilt={5}
                className="overflow-hidden rounded-3xl border border-slate-200 dark:border-[#4DFF14]/20 bg-slate-50/75 dark:bg-[#111411] p-7 hover:border-[#1D7E00]/45 dark:hover:border-[#4DFF14]/50 shadow-[0_18px_44px_rgba(10,12,10,0.05)] dark:shadow-[0_22px_54px_rgba(0,0,0,0.45)]"
              >
                <div className="space-y-5">
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Direct Contact
                  </h3>

                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 shrink-0 text-[#1D7E00] dark:text-[#5BFF24] mt-0.5" />
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Email</p>
                      <a
                        href={`mailto:${settings?.email || 'info@halkaraidev.org'}`}
                        className="text-sm font-medium text-slate-900 dark:text-white hover:text-[#1D7E00] dark:hover:text-[#5BFF24] transition-colors"
                      >
                        {settings?.email || 'info@halkaraidev.org'}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-[#1D7E00] dark:text-[#5BFF24] mt-0.5" />
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Phone</p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white tabular-nums">
                        {settings?.phone || '+252 63 400 8120'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 shrink-0 text-[#1D7E00] dark:text-[#5BFF24] mt-0.5" />
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Location</p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        {settings?.location || 'Hargeisa, Somaliland'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 shrink-0 text-[#1D7E00] dark:text-[#5BFF24] mt-0.5" />
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Office Hours</p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        {settings?.officeHours || 'Saturday – Thursday, 8:30 AM – 5:30 PM EAT'}
                      </p>
                    </div>
                  </div>

                  {socials.length > 0 && (
                    <div className="pt-4 border-t border-slate-200/70 dark:border-white/10">
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Follow Us</p>
                      <div className="flex flex-wrap gap-2.5">
                        {socials.map(({ label, href, Icon }) => (
                          <a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={label}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0C0A] text-slate-600 dark:text-slate-300 hover:border-[#1D7E00] hover:text-[#1D7E00] dark:hover:border-[#4DFF14] dark:hover:text-[#5BFF24] transition-colors"
                          >
                            <Icon className="h-4 w-4" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </Tilt3DCard>

              <div className="h-[320px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#4DFF14]/25 shadow-[0_14px_38px_rgba(10,12,10,0.06)] dark:shadow-[0_18px_46px_rgba(0,0,0,0.5),0_0_24px_-12px_rgba(77,255,20,0.28)]">
                <OfficeMap
                  location={settings?.location || 'Hargeisa, Somaliland'}
                  orgName={settings?.name || 'HALKAR AI DEVELOPERS'}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Animated Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 glass-surface"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-xl rounded-3xl border border-slate-200 dark:border-[#4DFF14]/30 bg-white dark:bg-[#111411] p-7 sm:p-8 shadow-[0_28px_90px_rgba(0,0,0,0.65)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#1D7E00]/10 text-[#1D7E00] dark:bg-[#4DFF14]/15 dark:text-[#5BFF24] dark:shadow-[0_0_24px_-6px_rgba(77,255,20,0.6)]">
                  <ServiceIcon name={selectedService.icon} className="h-6 w-6" />
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label="Close service details"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-5 font-mono text-xs text-[#1D7E00] dark:text-[#5BFF24] tabular-nums">
                Service {selectedService.number}
              </p>
              <h3
                id="service-modal-title"
                className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white"
              >
                {selectedService.title}
              </h3>
              <p className="mt-4 text-sm sm:text-base leading-[1.75] text-slate-600 dark:text-slate-300">
                {selectedService.fullDescription}
              </p>

              {selectedService.deliverables.length > 0 && (
                <div className="mt-6 pt-5 border-t border-slate-200 dark:border-white/10">
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
                    Key Deliverables
                  </h4>
                  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {selectedService.deliverables.map((item) => (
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
                <button
                  type="button"
                  onClick={() => handleRequestService(selectedService)}
                  className="btn-dev-primary h-11 px-5 text-sm cursor-pointer"
                >
                  Request This Service
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="btn-secondary h-11 px-5 text-sm cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
