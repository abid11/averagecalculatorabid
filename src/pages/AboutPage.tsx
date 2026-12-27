import { AdPlaceholder } from '../components/AdPlaceholder';
import { SeoHead } from '../components/SeoHead';
import { buildCanonicalUrl, SITE_NAME } from '../lib/constants';
import { Link } from '../lib/router';

export function AboutPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: `About ${SITE_NAME}`,
    url: buildCanonicalUrl('/about'),
    description:
      'Learn about Average Calculator, a free browser-only statistics utility built for clarity, accuracy, and user privacy.',
  };

  return (
    <>
      <SeoHead
        title={`About — ${SITE_NAME}`}
        description="Learn how Average Calculator computes mean, median, mode, quartiles, geometric, harmonic, and weighted averages entirely in your browser with zero tracking."
        canonicalPath="/about"
        jsonLd={jsonLd}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10 sm:py-14 space-y-8">
        <header className="space-y-3 border-b border-[#E2E6EC] pb-6">
          <div className="text-xs font-medium text-[#64748B]">About</div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
            About {SITE_NAME}
          </h1>
          <p className="text-base text-[#475569] leading-relaxed">
            A straightforward, accurate statistics calculator built to run privately inside your browser—with no sign-up walls, no backend storage, and clear explanations beside every number.
          </p>
        </header>

        <section className="space-y-4 text-[15px] text-[#334155] leading-relaxed">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">Why We Built This Tool</h2>
          <p>
            Many online calculators bury basic results under distracting popups, hide the step-by-step arithmetic, or leave users guessing which quartile or mode convention was used. {SITE_NAME} puts the core tool directly above the fold, validates messy pasted lists cleanly, and shows the exact formula behind every output.
          </p>
          <p>
            Every computation runs client-side in JavaScript using double-precision floating-point arithmetic. Your numbers never leave your device—making the tool safe for coursework, budgets, spreadsheets, and everyday checks.
          </p>
        </section>

        <section className="space-y-4 text-[15px] text-[#334155] leading-relaxed">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">Statistical Conventions Used</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Arithmetic Mean:</strong> Sum of all valid numeric entries divided by count (<span className="font-mono">n</span>).
            </li>
            <li>
              <strong>Median:</strong> Exact middle value of sorted data; for even counts, the arithmetic mean of the two central values.
            </li>
            <li>
              <strong>Mode:</strong> All values sharing the highest frequency greater than 1. When all unique values share the same frequency, no mode is reported.
            </li>
            <li>
              <strong>Quartiles (Q1, Q3) &amp; IQR:</strong> Exclusive median-of-halves method (Tukey / Moore &amp; McCabe), with outlier fences set at Q1 − 1.5×IQR and Q3 + 1.5×IQR.
            </li>
            <li>
              <strong>Geometric &amp; Harmonic Means:</strong> Computed for strictly positive datasets (<span className="font-mono">&gt; 0</span>) to avoid undefined roots or divisions by zero.
            </li>
            <li>
              <strong>Weighted Average:</strong> Calculated as <span className="font-mono">Σ(value × weight) ÷ Σ(weight)</span> across non-negative weights summing above zero.
            </li>
          </ul>
        </section>

        <div className="rounded-xl border border-[#E2E6EC] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-[#0F172A]">Ready to calculate?</h2>
            <p className="text-xs text-[#475569] mt-1">Jump back to the interactive calculator or browse our 10 statistical guides.</p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/blog"
              className="rounded-md border border-[#CBD3DF] px-3.5 py-2 text-xs font-medium text-[#0F172A] hover:bg-[#F1F4F8]"
            >
              Read Guides
            </Link>
            <Link
              to="/"
              className="rounded-md bg-[#0B57D0] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0842A0]"
            >
              Open Calculator
            </Link>
          </div>
        </div>

        <AdPlaceholder variant="horizontal" />
      </div>
    </>
  );
}
