import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Target } from 'lucide-react';
import { useSite } from '../contexts/SiteContext.tsx';
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts';
import { SafeImage } from '../components/SafeImage.tsx';
import { TestimonialsCarousel } from '../components/TestimonialsCarousel.tsx';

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

export function AboutPage() {
  const { data } = useSite();
  const settings = data?.settings;

  useDocumentMeta(
    'About Us',
    'Learn about HALKAR AI DEVELOPERS—our story, mission, vision, core values, and approach to innovation in Somaliland and beyond.'
  );

  return (
    <div>
      {/* Header */}
      <section className="border-b border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#111411]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">About Us</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white max-w-3xl">
            Who We Are & Why We Build
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
            HALKAR AI DEVELOPERS is a technology, artificial intelligence, software development, and digital solutions organization headquartered in Hargeisa, Somaliland.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Our Story
            </h2>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Halkar AI Developers started with a straightforward conviction: organizations across Somaliland and East Africa deserve thoughtfully engineered, locally grounded digital products that match global standards of quality.
            </p>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Too many institutions remain slowed down by manual spreadsheets, disconnected software, or generic templates built without understanding local languages and connectivity. We brought together engineers, AI researchers, UI/UX designers, and mentors to close that gap through practical innovation and open developer collaboration.
            </p>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {settings?.brandMessage ||
                'Welcome to Halkar AI Developers! Solve your technology challenges, save valuable time, and build a smarter digital future.'}
            </p>
          </div>

          <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
            <SafeImage
              src="/images/about-team-collab.jpg"
              alt="HALKAR AI DEVELOPERS team collaborating in Hargeisa"
              fallbackTitle="Halkar AI Developers Story"
              className="h-full min-h-[280px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-y border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#111411]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0C0A] p-8 sm:p-10">
              <Target className="h-6 w-6 text-[#1D7E00] dark:text-[#5BFF24]" />
              <h2 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
                Our Mission
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {settings?.mission ||
                  'To empower individuals, businesses, and communities through innovative technology, artificial intelligence, and accessible digital solutions.'}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0C0A] p-8 sm:p-10">
              <Compass className="h-6 w-6 text-[#1D7E00] dark:text-[#5BFF24]" />
              <h2 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
                Our Vision
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {settings?.vision ||
                  'To become a leading technology and AI development organization contributing to digital transformation and technological advancement in Somaliland and beyond.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">Core Values</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Principles That Guide Every Line of Code
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_VALUES.map((val) => (
            <div
              key={val.title}
              className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411] p-7"
            >
              <span className="font-mono text-xs text-[#1D7E00] dark:text-[#5BFF24] tabular-nums">
                {val.number}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold text-slate-900 dark:text-white">
                {val.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {val.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Objectives & Approach */}
      <section className="border-t border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#111411]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">
                Our Objectives
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Focused Milestones for Sustainable Impact
              </h2>
              <ul className="mt-6 space-y-4">
                {OBJECTIVES.map((obj, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                  >
                    <span className="font-mono text-xs font-semibold text-[#1D7E00] dark:text-[#5BFF24] mt-1 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">
                Our Approach to Innovation
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-8">
                From Discovery to Production Ownership
              </h2>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {INNOVATION_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0C0A] p-6"
                  >
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      Stage {item.step}
                    </span>
                    <h3 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0C0A] p-8">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Ready to build with Halkar AI Developers?
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Explore our services or reach out to discuss your next initiative.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/services"
                className="btn-primary px-5 py-2.5"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="btn-secondary px-5 py-2.5"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Testimonials Carousel */}
      <TestimonialsCarousel
        className="bg-white dark:bg-[#0A0C0A] border-b-0"
        cardClassName="bg-slate-50/80 dark:bg-[#111411]"
      />
    </div>
  );
}
