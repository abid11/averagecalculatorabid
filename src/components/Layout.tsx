import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CONTACT_EMAIL, SITE_NAME } from '../lib/constants';
import { Link, useRouter } from '../lib/router';
import { CookieBanner } from './CookieBanner';

interface LayoutProps {
  children: React.ReactNode;
}

const NAV_LINKS = [
  { to: '/', label: 'Calculator' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Layout({ children }: LayoutProps) {
  const { path, navigate } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (target: string) => {
    if (target === '/') return path === '/';
    return path === target || path.startsWith(`${target}/`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#0B57D0] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-30 border-b border-[#E2E6EC] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <Link
            to="/"
            className="font-display text-lg font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0 hover:text-[#0B57D0] transition-colors"
          >
            {SITE_NAME}
          </Link>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={active ? 'page' : undefined}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors underline-offset-8 ${
                    active
                      ? 'text-[#0B57D0] underline decoration-2'
                      : 'text-[#475569] hover:text-[#0F172A] hover:underline'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                navigate('/#calculator-input');
              }}
              className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#0B57D0] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0842A0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Calculate Now
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center rounded-md border border-[#E2E6EC] p-2 text-[#0F172A] hover:bg-[#F1F4F8] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#E2E6EC] bg-white px-4 py-3 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#EEF4FF] text-[#0B57D0]'
                      : 'text-[#475569] hover:bg-[#F1F4F8] hover:text-[#0F172A]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-[#E2E6EC] bg-white mt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E2E6EC]">
            <div className="md:col-span-5 space-y-3">
              <Link
                to="/"
                className="font-display text-lg font-bold tracking-tight text-[#0F172A] hover:text-[#0B57D0] transition-colors"
              >
                {SITE_NAME}
              </Link>
              <p className="text-sm text-[#475569] leading-relaxed max-w-sm">
                Free client-side calculator for mean, median, mode, range, quartiles, geometric mean, harmonic mean, and weighted averages. Your data stays in your browser.
              </p>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h3 className="text-xs font-semibold tracking-wide text-[#0F172A]">Tools</h3>
              <ul className="space-y-2 text-sm text-[#475569]">
                <li>
                  <Link to="/#calculator" className="hover:text-[#0B57D0] transition-colors">Mean &amp; Median</Link>
                </li>
                <li>
                  <Link to="/#calculator" className="hover:text-[#0B57D0] transition-colors">Weighted Average</Link>
                </li>
                <li>
                  <Link to="/#comparison" className="hover:text-[#0B57D0] transition-colors">Method Guide</Link>
                </li>
                <li>
                  <Link to="/#faq" className="hover:text-[#0B57D0] transition-colors">FAQ</Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold tracking-wide text-[#0F172A]">Popular Guides</h3>
              <ul className="space-y-2 text-sm text-[#475569]">
                <li>
                  <Link to="/blog/how-to-calculate-the-mean" className="hover:text-[#0B57D0] transition-colors">How to Calculate the Mean</Link>
                </li>
                <li>
                  <Link to="/blog/mean-median-and-mode-explained" className="hover:text-[#0B57D0] transition-colors">Mean, Median &amp; Mode</Link>
                </li>
                <li>
                  <Link to="/blog/how-to-calculate-weighted-average" className="hover:text-[#0B57D0] transition-colors">Weighted Average Guide</Link>
                </li>
                <li>
                  <Link to="/blog" className="hover:text-[#0B57D0] transition-colors font-medium text-[#0B57D0]">View All 10 Guides</Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h3 className="text-xs font-semibold tracking-wide text-[#0F172A]">Site</h3>
              <ul className="space-y-2 text-sm text-[#475569]">
                <li>
                  <Link to="/about" className="hover:text-[#0B57D0] transition-colors">About</Link>
                </li>
                <li>
                  <Link to="/privacy" className="hover:text-[#0B57D0] transition-colors">Privacy Policy</Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#0B57D0] transition-colors">Contact</Link>
                </li>
                <li>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#0B57D0] transition-colors">Email Support</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#64748B]">
            <p>© {new Date().getFullYear()} {SITE_NAME}. Built for free, private calculations.</p>
            <div className="flex flex-wrap items-center gap-4">
              <a href="/sitemap.xml" className="hover:text-[#0F172A] transition-colors">Sitemap</a>
              <span aria-hidden="true">·</span>
              <a href="/robots.txt" className="hover:text-[#0F172A] transition-colors">Robots</a>
              <span aria-hidden="true">·</span>
              <Link to="/privacy" className="hover:text-[#0F172A] transition-colors">Privacy</Link>
            </div>
          </div>
        </div>
      </footer>

      <CookieBanner />
    </div>
  );
}
