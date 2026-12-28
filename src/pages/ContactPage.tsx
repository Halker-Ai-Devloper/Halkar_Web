import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon, YoutubeIcon } from '../components/SocialIcons.tsx';
import { useSite } from '../contexts/SiteContext.tsx';
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts';
import { OfficeMap } from '../components/OfficeMap.tsx';
import { apiRequest, ApiError } from '../lib/api.ts';
import { isSafeHref } from '../lib/utils.ts';

export function ContactPage() {
  const { data } = useSite();
  const [searchParams] = useSearchParams();
  const settings = data?.settings;

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    subject: searchParams.get('subject') || '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useDocumentMeta(
    'Contact Us',
    'Get in touch with HALKAR AI DEVELOPERS in Hargeisa, Somaliland for AI engineering, software development, and technology consulting.'
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setSubmitting(true);
    try {
      const res = await apiRequest<{ message: string }>('/api/contact', {
        method: 'POST',
        body: form,
      });
      setSuccessMsg(res.message);
      setForm({ fullName: '', email: '', subject: '', message: '' });
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Unable to send your message right now. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const socials = [
    { label: 'GitHub', href: settings?.socialLinks.github || '', Icon: GithubIcon },
    { label: 'LinkedIn', href: settings?.socialLinks.linkedin || '', Icon: LinkedinIcon },
    { label: 'X / Twitter', href: settings?.socialLinks.twitter || '', Icon: TwitterIcon },
    { label: 'YouTube', href: settings?.socialLinks.youtube || '', Icon: YoutubeIcon },
  ].filter((s) => isSafeHref(s.href));

  return (
    <div>
      <section className="border-b border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#111411]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <p className="text-sm font-medium text-[#1D7E00] dark:text-[#5BFF24]">Contact Us</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white max-w-3xl">
            Start a Conversation
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
            Reach out to discuss software engineering, artificial intelligence projects, workshops, partnerships, or technical training.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411] p-7 sm:p-10">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Send Us a Message
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              All inquiries are validated and delivered directly to our team inbox in the Admin Dashboard.
            </p>

            {successMsg && (
              <div
                role="status"
                className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                <span>{successMsg}</span>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-300"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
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
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Your full name"
                    className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0A0C0A] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#1D7E00] dark:focus:border-[#4DFF14] focus:outline-none focus:ring-2 focus:ring-[#4DFF14]/25"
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
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0A0C0A] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#1D7E00] dark:focus:border-[#4DFF14] focus:outline-none focus:ring-2 focus:ring-[#4DFF14]/25"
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
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="How can we help?"
                  className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0A0C0A] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#1D7E00] dark:focus:border-[#4DFF14] focus:outline-none focus:ring-2 focus:ring-[#4DFF14]/25"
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
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your project timeline, goals, or question…"
                  className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0A0C0A] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#1D7E00] dark:focus:border-[#4DFF14] focus:outline-none focus:ring-2 focus:ring-[#4DFF14]/25"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary px-6 py-3"
              >
                {submitting ? 'Sending Message…' : 'Send Message'}
              </button>
            </form>
          </div>

          {/* Info Panel */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111411] p-7 space-y-5">
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Direct Contact
              </h2>

              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 shrink-0 text-[#1D7E00] dark:text-[#5BFF24] mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Email</p>
                  <a
                    href={`mailto:${settings?.email || 'info@halkaraidev.org'}`}
                    className="text-sm font-medium text-slate-900 dark:text-white hover:text-[#1D7E00] dark:hover:text-[#5BFF24]"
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
                <div className="pt-4 border-t border-slate-100 dark:border-white/10">
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Follow Us</p>
                  <div className="flex flex-wrap gap-2.5">
                    {socials.map(({ label, href, Icon }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-[#1D7E00] hover:text-[#1D7E00] dark:hover:border-[#4DFF14] dark:hover:text-[#5BFF24] transition-colors"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="h-[340px]">
              <OfficeMap
                location={settings?.location || 'Hargeisa, Somaliland'}
                orgName={settings?.name || 'HALKAR AI DEVELOPERS'}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
