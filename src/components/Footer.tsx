import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon, YoutubeIcon } from './SocialIcons.tsx';
import { BrandLogo } from './BrandLogo.tsx';
import { useSite } from '../contexts/SiteContext.tsx';
import { scrollToSection } from '../lib/scroll.ts';
import { isSafeHref } from '../lib/utils.ts';

export function Footer() {
  const { data } = useSite();
  const settings = data?.settings;
  const location = useLocation();
  const navigate = useNavigate();
  const year = new Date().getFullYear();

  const socials = [
    { label: 'GitHub', href: settings?.socialLinks.github || '', Icon: GithubIcon },
    { label: 'LinkedIn', href: settings?.socialLinks.linkedin || '', Icon: LinkedinIcon },
    { label: 'X / Twitter', href: settings?.socialLinks.twitter || '', Icon: TwitterIcon },
    { label: 'YouTube', href: settings?.socialLinks.youtube || '', Icon: YoutubeIcon },
  ].filter((s) => isSafeHref(s.href));

  const goSection = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } });
      window.setTimeout(() => scrollToSection(id), 100);
    } else {
      scrollToSection(id);
    }
  };

  return (
    <footer className="border-t border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#111411]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4 lg:col-span-1">
            <button
              type="button"
              onClick={() => goSection('home')}
              className="inline-flex cursor-pointer"
            >
              <BrandLogo size="lg" />
            </button>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {settings?.slogan || 'Empowering Innovation Through Technology'}
            </p>
            <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              {settings?.brandMessage ||
                'Welcome to Halkar AI Developers! Solve your technology challenges, save valuable time, and build a smarter digital future.'}
            </p>
            {socials.length > 0 && (
              <div className="flex items-center gap-3 pt-1">
                {socials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-[#1D7E00] hover:text-[#1D7E00] dark:hover:border-[#4DFF14] dark:hover:text-[#5BFF24] transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">
              Organization
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li><button type="button" onClick={() => goSection('about')} className="hover:text-[#1D7E00] dark:hover:text-[#5BFF24] transition-colors cursor-pointer">About Us</button></li>
              <li><button type="button" onClick={() => goSection('services')} className="hover:text-[#1D7E00] dark:hover:text-[#5BFF24] transition-colors cursor-pointer">Services</button></li>
              <li><button type="button" onClick={() => goSection('projects')} className="hover:text-[#1D7E00] dark:hover:text-[#5BFF24] transition-colors cursor-pointer">Projects</button></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">
              Community &amp; Resources
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li><button type="button" onClick={() => goSection('community')} className="hover:text-[#1D7E00] dark:hover:text-[#5BFF24] transition-colors cursor-pointer">Our Community</button></li>
              <li><button type="button" onClick={() => goSection('faq')} className="hover:text-[#1D7E00] dark:hover:text-[#5BFF24] transition-colors cursor-pointer">FAQ</button></li>
              <li><button type="button" onClick={() => goSection('contact')} className="hover:text-[#1D7E00] dark:hover:text-[#5BFF24] transition-colors cursor-pointer">Contact Us</button></li>
              <li><Link to="/admin" className="hover:text-[#1D7E00] dark:hover:text-[#5BFF24] transition-colors">Admin Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-[#1D7E00] dark:text-[#5BFF24]" />
                <span>{settings?.location || 'Hargeisa, Somaliland'}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#1D7E00] dark:text-[#5BFF24]" />
                <a
                  href={`mailto:${settings?.email || 'info@halkaraidev.org'}`}
                  className="hover:text-[#1D7E00] dark:hover:text-[#5BFF24] transition-colors"
                >
                  {settings?.email || 'info@halkaraidev.org'}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#1D7E00] dark:text-[#5BFF24]" />
                <span className="tabular-nums">{settings?.phone || '+252 63 400 8120'}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© {year} HALKAR AI DEVELOPERS. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Sitemap
            </a>
            <span aria-hidden="true">·</span>
            <button type="button" onClick={() => goSection('contact')} className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer">
              Hargeisa, Somaliland
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
