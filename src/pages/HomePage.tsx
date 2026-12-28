import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons.tsx';
import { useSite } from '../contexts/SiteContext.tsx';
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts';
import { SafeImage } from '../components/SafeImage.tsx';
import { ServiceIcon } from '../components/ServiceIcon.tsx';
import { TestimonialsCarousel } from '../components/TestimonialsCarousel.tsx';
import { FaqSection } from '../components/FaqSection.tsx';
import { isSafeHref } from '../lib/utils.ts';

const EXPERTISE_AREAS = [
  {
    number: '01',
    title: 'Applied Artificial Intelligence',
    description:
      'Production LLM assistants, Somali and English NLP workflows, computer vision, and practical predictive analytics.',
  },
  {
    number: '02',
    title: 'Full-Stack Web & Cloud Systems',
    description:
      'TypeScript, React, Next.js, Node.js, and PostgreSQL platforms built for speed, security, and maintainability.',
  },
  {
    number: '03',
    title: 'Mobile & Offline-First Products',
    description:
      'Resilient cross-platform mobile apps designed around real connectivity conditions and local digital payment flows.',
  },
  {
    number: '04',
    title: 'Product Design & Accessibility',
    description:
      'Human-centered research, high-contrast dual-theme design systems, and clear everyday user journeys.',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Engineering Built Around Real Problems',
    description:
      'Every architecture decision starts with measurable time saved, reliability, and clear operational value rather than hype.',
  },
  {
    title: 'Regional Context, Global Standards',
    description:
      'Based in Hargeisa, Somaliland, we design solutions aligned with local languages, infrastructure, and international code quality.',
  },
  {
    title: 'Transparent Collaboration',
    description:
      'Partners work directly with architects, engineers, and designers from initial discovery through deployment and team training.',
  },
  {
    title: 'Long-Term Mentorship & Ownership',
    description:
      'We document systems thoroughly, train partner staff, and strengthen the regional builder ecosystem through open workshops.',
  },
];

export function HomePage() {
  const { data } = useSite();
  const settings = data?.settings;
  const featuredServices = (data?.services || []).filter((s) => s.featured).slice(0, 4);
  const featuredProjects = (data?.projects || []).filter((p) => p.featured).slice(0, 3);
  const featuredTeam = (data?.team || []).filter((t) => t.featured).slice(0, 4);

  useDocumentMeta(
    'Empowering Innovation Through Technology',
    settings?.brandMessage ||
      'Welcome to Halkar AI Developers! Solve your technology challenges, save valuable time, and build a smarter digital future.'
  );

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-900/15 dark:border-[#4DFF14]/15 bg-[#0A0C0A] text-white">
        {/* Full-bleed architectural AI background image color-graded to electric lime green */}
        <motion.img
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
          src="/images/hero-ai-backdrop.jpg"
          alt="HALKAR AI DEVELOPERS futuristic technology headquarters"
          referrerPolicy="no-referrer"
          className="hero-lime-photo pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-88"
        />

        {/* Measured multi-layer matte charcoal + subtle lime contrast scrims */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A0C0A]/96 via-[#0A0C0A]/82 to-[#0A0C0A]/32"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0C0A] via-transparent to-[#0A0C0A]/58"
        />
        <div
          aria-hidden="true"
          className="lime-breathe pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_48%_at_20%_30%,rgba(77,255,20,0.22),transparent_70%)]"
        />

        <div className="relative mx-auto flex min-h-[610px] lg:min-h-[690px] max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
            {/* Primary Editorial Column */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8"
            >
              <p className="text-sm font-medium tracking-wide text-[#5BFF24] mb-5">
                {settings?.slogan || 'Empowering Innovation Through Technology'}
                <span aria-hidden="true" className="mx-2.5 text-white/35">·</span>
                <span className="text-slate-300 font-normal">
                  {settings?.location || 'Hargeisa, Somaliland'}
                </span>
              </p>

              <h1 className="font-display font-bold tracking-tight text-white text-[clamp(2.4rem,5vw,4.25rem)] leading-[1.06] text-balance max-w-3xl">
                {settings?.heroHeadline &&
                settings.heroHeadline !==
                  'Building Tomorrow Through Artificial Intelligence & Technology.' ? (
                  settings.heroHeadline
                ) : (
                  <>
                    Building Tomorrow Through{' '}
                    <span className="bg-gradient-to-r from-[#FFFFFF] via-[#C6FFAB] to-[#4DFF14] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(77,255,20,0.22)]">
                      Artificial Intelligence
                    </span>{' '}
                    &amp; Technology.
                  </>
                )}
              </h1>

              <p className="mt-6 text-base sm:text-lg leading-[1.7] text-slate-200/90 max-w-2xl">
                {settings?.heroDescription ||
                  'We transform innovative ideas into powerful digital solutions through artificial intelligence, software engineering, and modern technologies.'}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/services"
                  className="group btn-dev-primary h-12 px-7 text-sm"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/community"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.06] px-6 text-sm font-semibold text-white glass-surface transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4DFF14]/70 hover:bg-[#4DFF14]/[0.1] hover:shadow-[0_0_24px_-6px_rgba(77,255,20,0.52)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4DFF14] whitespace-nowrap"
                >
                  Join Our Community
                </Link>
              </div>
            </motion.div>

            {/* Restrained Glass Editorial Card anchored bottom-right on desktop */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 lg:flex lg:justify-end"
            >
              <div className="w-full max-w-sm rounded-2xl border border-[#4DFF14]/22 bg-[#0A0C0A]/70 glass-surface p-6 shadow-[0_18px_48px_rgba(0,0,0,0.55)]">
                <p className="text-xs font-semibold tracking-wide text-[#5BFF24] mb-2">
                  HALKAR AI DEVELOPERS
                </p>
                <p className="text-sm leading-relaxed text-slate-200/90">
                  {settings?.brandMessage ||
                    'Welcome to Halkar AI Developers! Solve your technology challenges, save valuable time, and build a smarter digital future.'}
                </p>
                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-300/80">
                    AI · Web · Mobile · Research
                  </span>
                  <Link
                    to="/projects"
                    className="group inline-flex items-center gap-1 text-xs font-semibold text-[#5BFF24] hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    View Work
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Organization Highlights Strip */}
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
                Active & completed projects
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

      {/* Featured Services (Asymmetric Bento Grid) */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">
              Featured Services
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Practical Engineering Across the Full Stack
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D7E00] dark:text-[#5BFF24] hover:underline whitespace-nowrap shrink-0"
          >
            View all 10 services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {featuredServices.map((service, index) => {
            const isWide = index === 0 || index === 3;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className={`group flex flex-col justify-between card-glow rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411] p-7 hover:border-[#1D7E00]/55 dark:hover:border-[#4DFF14]/55 ${
                  isWide ? 'md:col-span-7' : 'md:col-span-5'
                }`}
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
                  <h3 className="mt-6 font-display text-xl font-semibold text-slate-900 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 max-w-xl">
                    {service.shortDescription}
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-slate-100 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {service.deliverables.slice(0, 2).join(' · ')}
                  </p>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24] group-hover:translate-x-0.5 transition-transform whitespace-nowrap"
                  >
                    Learn More
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* About Organization Preview */}
      <section className="border-y border-slate-200/80 dark:border-white/10 bg-slate-50 dark:bg-[#111411]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-[#0A0C0A]">
              <SafeImage
                src="/images/about-team-collab.jpg"
                alt="Halkar AI Developers engineers collaborating in Hargeisa"
                fallbackTitle="Halkar AI Developers Team"
                className="h-full min-h-[280px] w-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">
                About the Organization
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                Driven by Purpose, Engineered for Regional Impact
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {settings?.mission ||
                  'To empower individuals, businesses, and communities through innovative technology, artificial intelligence, and accessible digital solutions.'}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {settings?.vision ||
                  'To become a leading technology and AI development organization contributing to digital transformation and technological advancement in Somaliland and beyond.'}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="btn-secondary px-5 py-2.5"
                >
                  Read Our Story
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Expertise Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">
            Our Expertise
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Disciplines That Power Modern Digital Products
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2 border-t border-slate-200 dark:border-white/10 pt-10">
          {EXPERTISE_AREAS.map((area) => (
            <div
              key={area.number}
              className="pb-8 border-b border-slate-200/80 dark:border-white/10"
            >
              <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                <span className="font-mono text-sm text-[#1D7E00] dark:text-[#5BFF24] mr-2.5 tabular-nums">
                  {area.number}.
                </span>
                {area.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="border-t border-slate-200/80 dark:border-white/10 bg-slate-50 dark:bg-[#111411]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">
                Featured Projects
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                Selected Work & Active Builds
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D7E00] dark:text-[#5BFF24] hover:underline whitespace-nowrap shrink-0"
            >
              Browse portfolio
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col overflow-hidden card-glow rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0C0A] hover:border-[#1D7E00]/55 dark:hover:border-[#4DFF14]/55"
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
                  <h3 className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 flex-1">
                    {project.summary}
                  </p>
                  {project.impactMetric && (
                    <p className="mt-4 text-xs font-medium text-[#1D7E00] dark:text-[#5BFF24]">
                      {project.impactMetric}
                    </p>
                  )}
                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-3">
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {project.technologies.slice(0, 3).join(' · ')}
                    </p>
                    <div className="flex items-center gap-2 shrink-0">
                      {isSafeHref(project.githubUrl) && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.name} GitHub`}
                          className="p-1.5 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                        >
                          <GithubIcon className="h-4 w-4" />
                        </a>
                      )}
                      {isSafeHref(project.liveDemoUrl) && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.name} Live Demo`}
                          className="p-1.5 text-slate-500 hover:text-[#1D7E00] dark:text-slate-400 dark:hover:text-[#5BFF24]"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Halkar & Innovation */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">
              Why Choose Halkar AI Developers?
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Reliable Craft, Clear Outcomes, Built to Last
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              We combine software engineering rigor with applied AI research and continuous learning—ensuring every system we build remains dependable long after launch day.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-200 dark:border-white/10 pt-6">
              <div>
                <Cpu className="h-5 w-5 text-[#1D7E00] dark:text-[#5BFF24]" />
                <p className="mt-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                  AI-Native Systems
                </p>
              </div>
              <div>
                <ShieldCheck className="h-5 w-5 text-[#1D7E00] dark:text-[#5BFF24]" />
                <p className="mt-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                  Security First
                </p>
              </div>
              <div>
                <Layers className="h-5 w-5 text-[#1D7E00] dark:text-[#5BFF24]" />
                <p className="mt-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                  Clean Architecture
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411] p-6"
              >
                <CheckCircle2 className="h-5 w-5 text-[#1D7E00] dark:text-[#5BFF24]" />
                <h3 className="mt-4 font-display text-base font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Preview */}
      <section className="border-y border-slate-200/80 dark:border-white/10 bg-slate-50 dark:bg-[#111411]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">
                Our Team
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                Engineers, Researchers & Designers
              </h2>
            </div>
            <Link
              to="/team"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D7E00] dark:text-[#5BFF24] hover:underline whitespace-nowrap shrink-0"
            >
              Meet the full team
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredTeam.map((member) => (
              <article
                key={member.id}
                className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0C0A] p-6"
              >
                <div className="h-14 w-14 overflow-hidden rounded-xl border border-slate-200 dark:border-white/10">
                  <SafeImage
                    src={member.imageUrl}
                    alt={member.fullName}
                    fallbackTitle={member.fullName}
                    isAvatar
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-slate-900 dark:text-white">
                  {member.fullName}
                </h3>
                <p className="text-xs font-medium text-[#1D7E00] dark:text-[#5BFF24] mt-0.5">
                  {member.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {member.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Innovation & Community Feature */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411] overflow-hidden">
          <div className="lg:col-span-6 p-8 sm:p-12">
            <Users className="h-6 w-6 text-[#1D7E00] dark:text-[#5BFF24]" />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Innovation & Technology Community
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Beyond client engineering, we host workshops, hackathons, applied AI research cohorts, and open developer roundtables connecting builders across Hargeisa and East Africa.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/community"
                className="btn-primary px-5 py-2.5"
              >
                Explore Community Programs
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="btn-secondary px-5 py-2.5"
              >
                Start a Conversation
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 h-full min-h-[280px]">
            <SafeImage
              src="/images/community-hackathon.jpg"
              alt="Developers collaborating at a Hargeisa tech workshop and hackathon"
              fallbackTitle="HALKAR Innovation Community"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Partner Testimonials Carousel */}
      <TestimonialsCarousel />

      {/* Comprehensive AI & Consulting FAQ */}
      <FaqSection />
    </div>
  );
}
