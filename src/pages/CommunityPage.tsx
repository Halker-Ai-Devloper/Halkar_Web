import { useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, Code2, GraduationCap, MapPin, Trophy, Users } from 'lucide-react';
import { useSite } from '../contexts/SiteContext.tsx';
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts';
import { SafeImage } from '../components/SafeImage.tsx';
import { apiRequest, ApiError } from '../lib/api.ts';
import { formatDate } from '../lib/utils.ts';

const PILLARS = [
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

const INITIAL_FORM = {
  fullName: '',
  email: '',
  roleInterest: 'AI & Machine Learning',
  experienceLevel: 'Intermediate' as 'Beginner' | 'Intermediate' | 'Advanced',
  portfolioUrl: '',
  motivation: '',
};

export function CommunityPage() {
  const { data } = useSite();
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);

  useDocumentMeta(
    'Our Community',
    'Join the HALKAR AI DEVELOPERS community for workshops, hackathons, developer collaboration, and training programs in Somaliland.'
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmittedMsg(null);
    setSubmitting(true);
    try {
      const res = await apiRequest<{ message: string }>('/api/community/apply', {
        method: 'POST',
        body: form,
      });
      setSubmittedMsg(res.message);
      setForm(INITIAL_FORM);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Unable to submit your application right now. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToForm = () => {
    document.getElementById('join-community-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#111411]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">Our Community</p>
              <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
                Learn, Collaborate & Build Together
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                A growing network of software developers, AI enthusiasts, designers, students, and technology innovators advancing digital excellence in Somaliland and beyond.
              </p>
              <button
                type="button"
                onClick={scrollToForm}
                className="mt-8 btn-primary px-6 py-3"
              >
                Join Our Community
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
        </div>
      </section>

      {/* Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(({ Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411] p-6"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1D7E00]/10 text-[#1D7E00] dark:bg-[#4DFF14]/15 dark:text-[#5BFF24]">
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">
                {title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="border-y border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#111411]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">
              Upcoming Programs & Events
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Workshops, Hackathons & Cohorts
            </h2>
          </div>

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
                      <span className="text-emerald-600 dark:text-emerald-400">Registration Open</span>
                    </>
                  ) : null}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-slate-900 dark:text-white">
                  {event.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {event.description}
                </p>
                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-white/10 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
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
      </section>

      {/* Join Our Community Application Form */}
      <section id="join-community-form" className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411] p-8 sm:p-12">
          <div className="max-w-2xl mb-8">
            <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">
              Application Form
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Join Our Community
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Tell us about your interests and experience. Our community coordinators review applications weekly and invite accepted members to upcoming cohorts and channels.
            </p>
          </div>

          {submittedMsg && (
            <div
              role="status"
              className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
              <span>{submittedMsg}</span>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-300"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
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
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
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
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0A0C0A] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#1D7E00] dark:focus:border-[#4DFF14] focus:outline-none focus:ring-2 focus:ring-[#4DFF14]/25"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="comm-role"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                >
                  Primary Track / Interest
                </label>
                <select
                  id="comm-role"
                  value={form.roleInterest}
                  onChange={(e) => setForm({ ...form, roleInterest: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0A0C0A] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#1D7E00] dark:focus:border-[#4DFF14] focus:outline-none focus:ring-2 focus:ring-[#4DFF14]/25"
                >
                  <option value="AI & Machine Learning">AI & Machine Learning</option>
                  <option value="Web Application Development">Web Application Development</option>
                  <option value="Mobile Application Development">Mobile Application Development</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="Research & Innovation">Research & Innovation</option>
                  <option value="IT & Cloud Infrastructure">IT & Cloud Infrastructure</option>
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
                  value={form.experienceLevel}
                  onChange={(e) =>
                    setForm({
                      ...form,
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
            </div>

            <div>
              <label
                htmlFor="comm-portfolio"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
              >
                GitHub, LinkedIn, or Portfolio URL (optional)
              </label>
              <input
                id="comm-portfolio"
                type="url"
                value={form.portfolioUrl}
                onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
                placeholder="https://github.com/username"
                className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0A0C0A] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#1D7E00] dark:focus:border-[#4DFF14] focus:outline-none focus:ring-2 focus:ring-[#4DFF14]/25"
              />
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
                rows={4}
                minLength={10}
                value={form.motivation}
                onChange={(e) => setForm({ ...form, motivation: e.target.value })}
                placeholder="Share your goals, projects you'd like to build, or what you hope to learn…"
                className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0A0C0A] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#1D7E00] dark:focus:border-[#4DFF14] focus:outline-none focus:ring-2 focus:ring-[#4DFF14]/25"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary px-6 py-3"
            >
              {submitting ? 'Submitting Application…' : 'Submit Community Application'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
