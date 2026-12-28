import { useRef, useState, type MouseEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import { SafeImage } from './SafeImage.tsx';
import { Tilt3DCard } from './Tilt3DCard.tsx';
import { scrollToSection } from '../lib/scroll.ts';
import { cn } from '../lib/utils.ts';

interface AboutSectionProps {
  mission?: string;
  vision?: string;
  location?: string;
}

type PillarTab = 'mission' | 'vision' | 'objectives';

const CORE_VALUES = [
  {
    number: '01',
    title: 'Innovation',
    description:
      'We question legacy bottlenecks and apply modern technology purposefully to solve practical problems.',
  },
  {
    number: '02',
    title: 'Creativity',
    description:
      'We blend engineering rigor with thoughtful design to craft memorable, intuitive digital experiences.',
  },
  {
    number: '03',
    title: 'Excellence',
    description:
      'We hold every interface, API, and model pipeline to clear standards of reliability, speed, and security.',
  },
  {
    number: '04',
    title: 'Collaboration',
    description:
      'Great software emerges when engineers, designers, researchers, and communities build openly together.',
  },
  {
    number: '05',
    title: 'Integrity',
    description:
      'We communicate honestly about timelines, trade-offs, privacy, and responsible AI deployment.',
  },
  {
    number: '06',
    title: 'Continuous Learning',
    description:
      'Technology evolves daily; we cultivate mentorship, experimentation, and shared growth across our team.',
  },
];

const OBJECTIVES = [
  'Deliver reliable AI-powered tools and full-stack software tailored to regional businesses and institutions.',
  'Advance applied research in local-language computing, accessible design, and offline-first architectures.',
  'Equip emerging developers in Somaliland through workshops, hackathons, and project-based mentorship.',
  'Help organizations transition from fragmented manual workflows to measurable digital operations.',
];

const INNOVATION_STEPS = [
  {
    step: '01',
    title: 'Discovery & Grounding',
    description:
      'We interview real users, map bottlenecks, and define measurable success criteria before writing code.',
  },
  {
    step: '02',
    title: 'Architecture & Prototyping',
    description:
      'Interactive prototypes and technical specs validate feasibility, accessibility, and data security early.',
  },
  {
    step: '03',
    title: 'Iterative Engineering',
    description:
      'Clean TypeScript, automated validation, and transparent milestones keep partners aligned at every sprint.',
  },
  {
    step: '04',
    title: 'Deployment & Enablement',
    description:
      'We ship to production, monitor real performance, and train internal teams for lasting ownership.',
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
      'Partners work directly with architects, engineers, and designers from initial discovery through deployment and training.',
  },
  {
    title: 'Long-Term Mentorship & Ownership',
    description:
      'We document systems thoroughly, train partner staff, and strengthen the regional builder ecosystem through open workshops.',
  },
];

/**
 * 3D Orbital showcase stage wrapping the About studio photo with layered Z-depth cards
 * and dual rotating electric-lime rings inspired by the chrome orbital Halkar logo.
 */
function OrbitalStoryShowcase({ location }: { location: string }) {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });
  const parallaxFrameY = useTransform(scrollYProgress, [0, 1], [22, -22]);
  const parallaxTopBadgeY = useTransform(scrollYProgress, [0, 1], [-14, 18]);
  const parallaxBottomBadgeY = useTransform(scrollYProgress, [0, 1], [18, -16]);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const spring = { stiffness: 150, damping: 20, mass: 0.6 };
  const rotateY = useSpring(useTransform(px, [0, 1], [-10, 10]), spring);
  const rotateX = useSpring(useTransform(py, [0, 1], [8, -8]), spring);
  const badgeShiftX = useSpring(useTransform(px, [0, 1], [-14, 14]), spring);
  const badgeShiftY = useSpring(useTransform(py, [0, 1], [-10, 10]), spring);
  const badgeCounterX = useTransform(badgeShiftX, (v) => -v * 0.8);
  const badgeCounterY = useTransform(badgeShiftY, (v) => -v * 0.8);
  const topChipY = useTransform([badgeShiftY, parallaxTopBadgeY], ([b, p]) => Number(b) + Number(p));
  const bottomChipY = useTransform([badgeCounterY, parallaxBottomBadgeY], ([b, p]) => Number(b) + Number(p));

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    px.set(Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)));
    py.set(Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)));
  };

  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ perspective: 1300 }}
      className="relative mx-auto w-full max-w-xl lg:max-w-none py-6"
    >
      {/* Ambient Electric Lime 3D Backlight */}
      <div
        aria-hidden="true"
        className="lime-breathe pointer-events-none absolute -inset-4 rounded-[32px] bg-[radial-gradient(ellipse_62%_58%_at_50%_50%,rgba(77,255,20,0.22),transparent_72%)] dark:bg-[radial-gradient(ellipse_65%_60%_at_50%_50%,rgba(77,255,20,0.26),transparent_72%)]"
      />

      {/* Tilting 3D Stage */}
      <motion.div
        style={
          prefersReduced
            ? undefined
            : {
                y: parallaxFrameY,
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="relative will-change-transform"
      >
        {/* Outer rotating 3D orbital ellipse ring */}
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            animate={{ rotateZ: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            style={{
              transform: 'rotateX(68deg) rotateY(-12deg) translateZ(18px)',
            }}
            className="pointer-events-none absolute -inset-6 sm:-inset-8 rounded-full border border-[#1D7E00]/30 dark:border-[#4DFF14]/35 shadow-[0_0_24px_rgba(77,255,20,0.18)]"
          >
            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-[#4DFF14] shadow-[0_0_16px_4px_rgba(77,255,20,0.85)]" />
          </motion.div>
        )}

        {/* Secondary counter-rotating orbital ring */}
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            animate={{ rotateZ: -360 }}
            transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
            style={{
              transform: 'rotateX(72deg) rotateY(22deg) translateZ(-12px)',
            }}
            className="pointer-events-none absolute -inset-10 rounded-full border border-dashed border-slate-400/30 dark:border-[#5BFF24]/20"
          />
        )}

        {/* Primary Framed Photo Card */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-[#4DFF14]/30 bg-[#0A0C0A] shadow-[0_24px_64px_rgba(10,12,10,0.22)] dark:shadow-[0_28px_72px_rgba(0,0,0,0.7),0_0_40px_-14px_rgba(77,255,20,0.3)]">
          <SafeImage
            src="/images/about-team-collab.jpg"
            alt="HALKAR AI DEVELOPERS engineers collaborating in Hargeisa"
            fallbackTitle="Halkar AI Developers Studio"
            className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0C0A]/75 via-[#0A0C0A]/15 to-transparent"
          />
          {/* Subtle lime scan rim along bottom */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#4DFF14] to-transparent opacity-80"
          />
        </div>

        {/* Floating Z-depth glass card — top left */}
        <motion.div
          style={
            prefersReduced
              ? undefined
              : {
                  x: badgeShiftX,
                  y: topChipY,
                  transform: 'translateZ(46px)',
                }
          }
          initial={{ opacity: 0, y: -14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="absolute -top-3 left-3 sm:left-5 rounded-2xl border border-white/20 dark:border-[#4DFF14]/35 bg-[#0A0C0A]/86 glass-surface px-4 py-3 text-white shadow-[0_14px_34px_rgba(0,0,0,0.5)] will-change-transform"
        >
          <p className="font-mono text-[11px] font-semibold tracking-wider text-[#5BFF24]">
            HQ · {location}
          </p>
          <p className="mt-0.5 text-xs text-slate-200/90">
            Local Context, Global Standards
          </p>
        </motion.div>

        {/* Floating Z-depth glass card — bottom right */}
        <motion.div
          style={
            prefersReduced
              ? undefined
              : {
                  x: badgeCounterX,
                  y: bottomChipY,
                  transform: 'translateZ(56px)',
                }
          }
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="absolute -bottom-4 right-3 sm:right-5 rounded-2xl border border-white/20 dark:border-[#4DFF14]/40 bg-[#0A0C0A]/90 glass-surface px-4 py-3 text-white shadow-[0_16px_38px_rgba(0,0,0,0.55)] will-change-transform"
        >
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#4DFF14]/15 text-[#5BFF24]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-white">AI-Native Engineering</p>
              <p className="text-[11px] text-slate-300/85">Web · Mobile · Automation</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export function AboutSection({
  mission,
  vision,
  location = 'Hargeisa, Somaliland',
}: AboutSectionProps) {
  const prefersReduced = useReducedMotion();
  const [activePillar, setActivePillar] = useState<PillarTab>('mission');
  const [activeStep, setActiveStep] = useState<string>('01');

  const pillarTabs: { id: PillarTab; label: string; Icon: typeof Target }[] = [
    { id: 'mission', label: 'Our Mission', Icon: Target },
    { id: 'vision', label: 'Our Vision', Icon: Compass },
    { id: 'objectives', label: 'Objectives', Icon: CheckCircle2 },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden scroll-mt-[74px] border-b border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0A0C0A]"
    >
      {/* Subtle architectural perspective grid accent in dark/light mode */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid opacity-35 dark:opacity-25 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,black,transparent_85%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-22 sm:px-6 lg:px-8 space-y-24">
        {/* 1. STORY & INTERACTIVE 3D ORBITAL SHOWCASE */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">
              About Us
              <span aria-hidden="true" className="mx-2 text-slate-400">·</span>
              <span className="text-slate-500 dark:text-slate-400 font-normal">
                HALKAR AI DEVELOPERS
              </span>
            </p>

            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08] text-balance">
              Engineering Digital Futures With{' '}
              <span className="bg-gradient-to-r from-[#1D7E00] via-[#2BC900] to-[#1D7E00] dark:from-white dark:via-[#C6FFAB] dark:to-[#4DFF14] bg-clip-text text-transparent">
                3D Precision &amp; Purpose
              </span>
            </h2>

            <p className="text-base leading-[1.75] text-slate-600 dark:text-slate-300">
              HALKAR AI DEVELOPERS started with a straightforward conviction: organizations across Somaliland and East Africa deserve thoughtfully engineered, locally grounded digital products that match global standards of quality.
            </p>

            <p className="text-sm sm:text-base leading-[1.75] text-slate-600 dark:text-slate-400">
              Too many institutions remain slowed down by manual spreadsheets, disconnected software, or generic templates built without understanding local languages and connectivity. We combine applied AI research, software architecture, and clean UI/UX engineering to close that gap.
            </p>

            {/* Interactive Capability Anchors */}
            <div className="pt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-200 dark:border-white/10">
              {[
                { Icon: Cpu, label: 'AI-Native Systems', detail: 'LLMs & Automation' },
                { Icon: ShieldCheck, label: 'Security First', detail: 'Validated APIs' },
                { Icon: Layers, label: 'Clean Architecture', detail: 'Built to Scale' },
              ].map(({ Icon, label, detail }) => (
                <motion.div
                  key={label}
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                  className="group rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-[#111411]/85 p-3.5 hover:border-[#1D7E00]/50 dark:hover:border-[#4DFF14]/50 transition-colors"
                >
                  <Icon className="h-5 w-5 text-[#1D7E00] dark:text-[#5BFF24] transition-transform duration-200 group-hover:scale-110" />
                  <p className="mt-2 text-xs font-semibold text-slate-900 dark:text-white">
                    {label}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    {detail}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection('services')}
                className="group btn-dev-primary h-11 px-6 text-sm cursor-pointer"
              >
                <span>Explore Capabilities</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="btn-secondary h-11 px-5 text-sm cursor-pointer"
              >
                Partner With Us
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.94, rotateY: -8 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <OrbitalStoryShowcase location={location} />
          </motion.div>
        </div>

        {/* 2. INTERACTIVE MISSION / VISION / OBJECTIVES 3D FLIP STAGE */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 28, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Tilt3DCard
            maxTilt={3.5}
            className="overflow-hidden rounded-3xl border border-slate-200 dark:border-[#4DFF14]/25 bg-slate-50/75 dark:bg-[#111411] p-6 sm:p-10 shadow-[0_20px_50px_rgba(10,12,10,0.06)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.5)] hover:border-[#1D7E00]/40 dark:hover:border-[#4DFF14]/45"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 pb-6 border-b border-slate-200 dark:border-white/10">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#1D7E00] dark:text-[#5BFF24]">
                Strategic Foundation
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                Mission, Vision &amp; Key Objectives
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Mission, Vision, and Objectives"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0C0A] p-1"
            >
              {pillarTabs.map(({ id, label, Icon }) => {
                const isActive = activePillar === id;
                return (
                  <button
                    key={id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActivePillar(id)}
                    className={cn(
                      'relative inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap',
                      isActive
                        ? 'text-slate-900 dark:text-[#070C05]'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="about-pillar-active"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-slate-900/8 dark:bg-[#4DFF14] dark:shadow-[0_0_20px_-6px_rgba(77,255,20,0.8)]"
                      />
                    )}
                    <Icon className="relative z-10 h-4 w-4" />
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ perspective: 1000 }} className="pt-8 min-h-[168px]">
            <AnimatePresence mode="wait">
              {activePillar === 'mission' && (
                <motion.div
                  key="mission"
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, rotateX: -14, y: 16 }}
                  animate={prefersReduced ? { opacity: 1 } : { opacity: 1, rotateX: 0, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, rotateX: 12, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center"
                >
                  <div className="md:col-span-1">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1D7E00]/10 text-[#1D7E00] dark:bg-[#4DFF14]/15 dark:text-[#5BFF24]">
                      <Target className="h-7 w-7" />
                    </span>
                  </div>
                  <div className="md:col-span-11">
                    <p className="font-mono text-xs text-[#1D7E00] dark:text-[#5BFF24] mb-2">
                      01 · PURPOSE
                    </p>
                    <p className="font-display text-xl sm:text-2xl font-semibold leading-snug text-slate-900 dark:text-white max-w-4xl">
                      {mission ||
                        'To empower individuals, businesses, and communities through innovative technology, artificial intelligence, and accessible digital solutions.'}
                    </p>
                  </div>
                </motion.div>
              )}

              {activePillar === 'vision' && (
                <motion.div
                  key="vision"
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, rotateX: -14, y: 16 }}
                  animate={prefersReduced ? { opacity: 1 } : { opacity: 1, rotateX: 0, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, rotateX: 12, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center"
                >
                  <div className="md:col-span-1">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1D7E00]/10 text-[#1D7E00] dark:bg-[#4DFF14]/15 dark:text-[#5BFF24]">
                      <Compass className="h-7 w-7" />
                    </span>
                  </div>
                  <div className="md:col-span-11">
                    <p className="font-mono text-xs text-[#1D7E00] dark:text-[#5BFF24] mb-2">
                      02 · DIRECTION
                    </p>
                    <p className="font-display text-xl sm:text-2xl font-semibold leading-snug text-slate-900 dark:text-white max-w-4xl">
                      {vision ||
                        'To become a leading technology and AI development organization contributing to digital transformation and technological advancement in Somaliland and beyond.'}
                    </p>
                  </div>
                </motion.div>
              )}

              {activePillar === 'objectives' && (
                <motion.div
                  key="objectives"
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, rotateX: -14, y: 16 }}
                  animate={prefersReduced ? { opacity: 1 } : { opacity: 1, rotateX: 0, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, rotateX: 12, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                >
                  {OBJECTIVES.map((obj, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0C0A] p-4"
                    >
                      <span className="font-mono text-xs font-semibold text-[#1D7E00] dark:text-[#5BFF24] mt-0.5 tabular-nums">
                        0{idx + 1}
                      </span>
                      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {obj}
                      </p>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          </Tilt3DCard>
        </motion.div>

        {/* 3. CORE VALUES — 3D TILT INTERACTIVE CARDS */}
        <div>
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl mb-10"
          >
            <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">Core Values</p>
            <h3 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Principles That Guide Every Line of Code
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((val, idx) => (
              <motion.div
                key={val.title}
                initial={prefersReduced ? false : { opacity: 0, y: 28, rotateX: 14 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Tilt3DCard
                  maxTilt={8}
                  className="group overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/75 dark:bg-[#111411] p-7 hover:border-[#1D7E00]/55 dark:hover:border-[#4DFF14]/60 hover:shadow-[0_18px_44px_-16px_rgba(29,126,0,0.2)] dark:hover:shadow-[0_22px_50px_-14px_rgba(77,255,20,0.3)]"
                >
                  <div
                    className="flex flex-col h-full"
                    style={prefersReduced ? undefined : { transform: 'translateZ(26px)' }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#1D7E00] dark:text-[#5BFF24] tabular-nums">
                        {val.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-8 rounded-full bg-slate-200 dark:bg-white/10 group-hover:bg-[#1D7E00] dark:group-hover:bg-[#4DFF14] group-hover:shadow-[0_0_12px_rgba(77,255,20,0.8)] transition-all duration-300"
                      />
                    </div>
                    <h4 className="mt-5 font-display text-xl font-bold text-slate-900 dark:text-white">
                      {val.title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {val.description}
                    </p>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 4. INTERACTIVE 4-STAGE INNOVATION TIMELINE */}
        <div className="pt-8 border-t border-slate-200 dark:border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">
                How We Deliver
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                From Discovery to Production Ownership
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Select a stage to inspect our focus
            </p>
          </div>

          <div className="relative">
            {/* Animated Electric Lime progress beam connecting desktop stages */}
            <motion.div
              aria-hidden="true"
              initial={prefersReduced ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:block origin-left absolute top-[22px] left-6 right-6 h-[2px] bg-gradient-to-r from-[#1D7E00] via-[#4DFF14] to-[#1D7E00] opacity-55"
            />

            <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {INNOVATION_STEPS.map((item, idx) => {
                const isSelected = activeStep === item.step;
                return (
                  <motion.div
                    key={item.step}
                    initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Tilt3DCard
                      maxTilt={6}
                      className={cn(
                        'overflow-hidden rounded-2xl border transition-all duration-300',
                        isSelected
                          ? 'border-[#1D7E00]/65 dark:border-[#4DFF14]/70 bg-white dark:bg-[#111411] -translate-y-1 shadow-[0_14px_34px_-12px_rgba(29,126,0,0.2)] dark:shadow-[0_18px_40px_-14px_rgba(77,255,20,0.35)]'
                          : 'border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#111411]/60 hover:border-[#1D7E00]/40 dark:hover:border-[#4DFF14]/35'
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveStep(item.step)}
                        onMouseEnter={() => setActiveStep(item.step)}
                        className="group flex h-full w-full flex-col p-6 text-left cursor-pointer"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <span
                            className={cn(
                              'inline-flex h-11 w-11 items-center justify-center rounded-xl font-mono text-sm font-bold tabular-nums transition-all duration-300',
                              isSelected
                                ? 'bg-[#1D7E00] text-white dark:bg-[#4DFF14] dark:text-[#070C05] dark:shadow-[0_0_20px_rgba(77,255,20,0.75)]'
                                : 'bg-white dark:bg-[#0A0C0A] border border-slate-200 dark:border-white/15 text-slate-500 dark:text-slate-400'
                            )}
                          >
                            {item.step}
                          </span>
                        </div>
                        <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                          {item.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                          {item.description}
                        </p>
                      </button>
                    </Tilt3DCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 5. WHY CHOOSE US STRIP */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 pt-6 border-t border-slate-200 dark:border-white/10">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group pt-4 border-t-2 border-transparent hover:border-[#1D7E00] dark:hover:border-[#4DFF14] transition-colors duration-250"
            >
              <CheckCircle2 className="h-5 w-5 text-[#1D7E00] dark:text-[#5BFF24] transition-transform duration-200 group-hover:scale-110" />
              <h4 className="mt-3 font-display text-sm font-semibold text-slate-900 dark:text-white">
                {item.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
