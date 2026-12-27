import { SeoHead } from '../components/SeoHead';
import { buildCanonicalUrl, CONTACT_EMAIL, SITE_NAME } from '../lib/constants';
import { Link } from '../lib/router';

export function PrivacyPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `Privacy Policy — ${SITE_NAME}`,
    url: buildCanonicalUrl('/privacy'),
    description:
      'Privacy policy for Average Calculator detailing localStorage usage, cookie consent preferences, AdSense placeholders, and client-side data handling.',
  };

  return (
    <>
      <SeoHead
        title={`Privacy Policy — ${SITE_NAME}`}
        description="Read how Average Calculator handles your data, browser localStorage history, cookie consent choices, and reserved advertisement placeholder slots."
        canonicalPath="/privacy"
        jsonLd={jsonLd}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10 sm:py-14 space-y-8">
        <header className="space-y-3 border-b border-[#E2E6EC] pb-6">
          <div className="text-xs font-medium text-[#64748B]">Legal · Effective December 27, 2026</div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
            Privacy Policy
          </h1>
          <p className="text-base text-[#475569] leading-relaxed">
            {SITE_NAME} ({buildCanonicalUrl('/')}) is designed as a client-side utility. We do not require accounts, collect personal profiles, or transmit your entered numbers to any server.
          </p>
        </header>

        <section className="space-y-3 text-[15px] text-[#334155] leading-relaxed">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">1. Local-Only Calculation Processing</h2>
          <p>
            Every calculation you perform—including standard summary statistics, quartile detection, visualisations, and weighted average rows—executes locally inside your web browser. We do not run a backend database or API that receives your datasets.
          </p>
        </section>

        <section className="space-y-3 text-[15px] text-[#334155] leading-relaxed">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">2. Browser localStorage Usage</h2>
          <p>
            We store two small keys in your browser&apos;s <span className="font-mono text-sm">localStorage</span> solely to improve usability:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <span className="font-mono text-sm">avgcalc_history_v1</span> — stores up to 10 recent calculations locally on your device so you can restore them later. You can delete this history at any time with the &ldquo;Clear history&rdquo; button inside the calculator or through your browser settings.
            </li>
            <li>
              <span className="font-mono text-sm">avgcalc_cookie_consent_v1</span> — remembers whether you clicked Accept or Reject on our preference banner so the banner does not reappear unnecessarily.
            </li>
          </ul>
        </section>

        <section className="space-y-3 text-[15px] text-[#334155] leading-relaxed">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">3. Cookies &amp; Future Advertising (AdSense Placeholders)</h2>
          <p>
            Currently, this website displays static, dashed-border boxes labeled &ldquo;Advertisement&rdquo; as layout placeholders only. No Google AdSense script, publisher ID, third-party ad cookie, or analytics tracker is loaded by this application.
          </p>
          <p>
            If advertising (such as Google AdSense) is ever enabled in a future update, third-party vendors may use cookies to serve ads based on prior visits. Before enabling any advertising scripts, we will update this policy, disclose the relevant vendors, and honor your cookie consent selection. Users may also manage personalized advertising preferences via Google&apos;s Ad Settings at any time.
          </p>
        </section>

        <section className="space-y-3 text-[15px] text-[#334155] leading-relaxed">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">4. Sponsored / Recommended Link Disclosures</h2>
          <p>
            Sections labeled &ldquo;Recommended&rdquo; currently contain non-active placeholder links marked with <span className="font-mono text-sm">rel=&quot;nofollow sponsored&quot;</span>. No affiliate commission or paid sponsorship is currently active. Any future affiliate links will be clearly disclosed directly alongside the recommendation.
          </p>
        </section>

        <section className="space-y-3 text-[15px] text-[#334155] leading-relaxed">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">5. Hosting &amp; Standard Server Logs</h2>
          <p>
            This static site is intended for hosting on Vercel. Like all web hosts, standard network logs (such as IP address, browser type, and requested path) may be briefly processed by the hosting provider strictly for reliability and security.
          </p>
        </section>

        <section className="space-y-3 text-[15px] text-[#334155] leading-relaxed">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">6. Contact Regarding Privacy</h2>
          <p>
            If you have questions about this policy, email us at{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-[#0B57D0] underline underline-offset-2">
              {CONTACT_EMAIL}
            </a>{' '}
            or visit our{' '}
            <Link to="/contact" className="font-medium text-[#0B57D0] underline underline-offset-2">
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </>
  );
}
