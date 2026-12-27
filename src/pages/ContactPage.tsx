import { Mail } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { buildCanonicalUrl, CONTACT_EMAIL, SITE_NAME } from '../lib/constants';
import { Link } from '../lib/router';

export function ContactPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `Contact — ${SITE_NAME}`,
    url: buildCanonicalUrl('/contact'),
    description:
      'Contact the creator of Average Calculator via email for bug reports, formula suggestions, or accessibility feedback.',
  };

  return (
    <>
      <SeoHead
        title={`Contact — ${SITE_NAME}`}
        description="Have a question, bug report, or guide suggestion for Average Calculator? Reach out directly by email."
        canonicalPath="/contact"
        jsonLd={jsonLd}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10 sm:py-14 space-y-8">
        <header className="space-y-3 border-b border-[#E2E6EC] pb-6">
          <div className="text-xs font-medium text-[#64748B]">Contact</div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
            Get in Touch
          </h1>
          <p className="text-base text-[#475569] leading-relaxed">
            Found a calculation edge case, spotted a typo in one of the guides, or want to suggest a new statistical feature? Send a message directly by email.
          </p>
        </header>

        <div className="rounded-xl border border-[#E2E6EC] bg-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B57D0]">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Direct Email
            </div>
            <div className="font-mono text-base sm:text-lg font-medium text-[#0F172A] break-all">
              {CONTACT_EMAIL}
            </div>
            <p className="text-xs text-[#64748B]">
              Because this app has no backend server or contact form database, emailing directly opens your default mail client.
            </p>
          </div>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=Average%20Calculator%20Feedback`}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0B57D0] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0842A0] transition-colors whitespace-nowrap shrink-0"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Send Email
          </a>
        </div>

        <section className="space-y-3 text-sm text-[#475569] leading-relaxed">
          <h2 className="font-display text-lg font-bold text-[#0F172A]">Helpful Details to Include</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>For calculation questions, include the exact input numbers and what output you expected.</li>
            <li>For display issues, mention whether you are on mobile or desktop and which browser you use.</li>
            <li>
              For privacy inquiries, see our{' '}
              <Link to="/privacy" className="text-[#0B57D0] underline underline-offset-2">
                Privacy Policy
              </Link>
              .
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
