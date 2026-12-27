import { ArrowRight, BookOpen, Calculator as CalculatorIcon, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Calculator } from '../components/Calculator';
import { RecommendedLink } from '../components/RecommendedLink';
import { SeoHead } from '../components/SeoHead';
import { ARTICLES } from '../data/articles';
import { buildCanonicalUrl } from '../lib/constants';
import { Link } from '../lib/router';

const FAQS = [
  {
    q: 'What is the difference between mean, median, and mode?',
    a: 'The mean is the arithmetic average found by summing all numbers and dividing by the count. The median is the exact middle value when numbers are sorted in ascending order. The mode is the value that appears most frequently in the dataset.',
  },
  {
    q: 'How do you calculate the average of 10, 20, 30, and 40?',
    a: 'Add the four numbers together (10 + 20 + 30 + 40 = 100) and divide by the count (4). The arithmetic mean is 25. Because the set has an even count and is evenly spaced, the median is the average of the two middle values (20 and 30), which is also 25.',
  },
  {
    q: 'What is the mode of 2, 4, 4, and 6?',
    a: 'The mode is 4 because it appears twice while 2 and 6 appear only once. If every distinct number in a dataset appears with the exact same frequency, there is no mode.',
  },
  {
    q: 'When should I use the median instead of the mean?',
    a: 'Use the median whenever your data is skewed or contains extreme outliers—such as household incomes, home prices, or wait times—because outliers pull the mean toward the extreme value while the median remains anchored near the typical observation.',
  },
  {
    q: 'When are geometric mean and harmonic mean available?',
    a: 'Both require strictly positive numbers (> 0) for standard statistical use. Geometric mean is ideal for compound growth rates and ratios, while harmonic mean is ideal for averaging rates such as speed across equal distances. When a dataset contains zero or negative values, the calculator clearly explains why each cannot be computed.',
  },
  {
    q: 'Are my numbers sent to a server or stored online?',
    a: 'No. Every calculation runs completely client-side inside your web browser. Optional calculation history is saved strictly inside your device’s localStorage and can be cleared with one click.',
  },
];

const HOME_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'Average Calculator — Mean, Median, Mode & Range',
      url: buildCanonicalUrl('/'),
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'All',
      browserRequirements: 'Requires JavaScript',
      description:
        'Free online calculator to compute arithmetic mean, median, mode, range, sum, count, min, max, quartiles, geometric mean, harmonic mean, and weighted averages with step-by-step explanations.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
  ],
};

const COMPARISON_ROWS = [
  {
    measure: 'Arithmetic Mean',
    formula: 'Σx ÷ n',
    bestFor: 'Symmetric numbers without extreme outliers (test scores, daily bills)',
    outlierEffect: 'High — pulled strongly toward extreme values',
  },
  {
    measure: 'Median (Q2)',
    formula: 'Middle sorted value',
    bestFor: 'Skewed distributions (salaries, house prices, wait times)',
    outlierEffect: 'Low — stays anchored at the 50th percentile',
  },
  {
    measure: 'Mode',
    formula: 'Most frequent value',
    bestFor: 'Repeated values, categories, shoe sizes, common survey answers',
    outlierEffect: 'None — unaffected by extreme values',
  },
  {
    measure: 'Weighted Average',
    formula: 'Σ(x × w) ÷ Σw',
    bestFor: 'Syllabus grades, GPA, portfolio returns, unequal group sizes',
    outlierEffect: 'Depends on the weight assigned to the outlier',
  },
  {
    measure: 'Geometric Mean',
    formula: '(∏x)^(1/n)',
    bestFor: 'Compound growth rates, ratios, and positive multiplicative scales',
    outlierEffect: 'Moderate — compresses large positive spikes',
  },
  {
    measure: 'Harmonic Mean',
    formula: 'n ÷ Σ(1/x)',
    bestFor: 'Rates over equal units such as round-trip average speed',
    outlierEffect: 'Sensitive to very small positive values near zero',
  },
];

export function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const featuredGuides = ARTICLES.slice(0, 6);

  return (
    <>
      <SeoHead
        title="Average Calculator — Mean, Median, Mode & Range Online Free"
        description="Calculate mean, median, mode, range, quartiles, geometric, harmonic, and weighted averages instantly. Paste numbers for live stats, charts, and step-by-step math."
        canonicalPath="/"
        ogType="website"
        jsonLd={HOME_JSON_LD}
      />

      {/* Hero + Calculator Above the Fold */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-8 sm:pt-10 pb-6 space-y-6">
        <div className="max-w-3xl space-y-2.5">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] leading-tight">
            Average Calculator — Mean, Median, Mode &amp; Range
          </h1>
          <p className="text-base text-[#475569] leading-relaxed">
            Paste numbers separated by commas, spaces, or line breaks to get instant mean, median, mode, range, quartiles, geometric and harmonic means, weighted averages, charts, and step-by-step explanations. Private and client-side only.
          </p>
        </div>

        <Calculator />
      </div>

      {/* AdSense placeholder slot (clean dashed box, no ad script) */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4">
        <AdPlaceholder variant="horizontal" />
      </div>

      {/* How It Works */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
            How This Average Calculator Works
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            Every result updates immediately in your browser as you edit your dataset—no account, no server upload, and no rounding drift.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-lg border border-[#E2E6EC] bg-white p-6 space-y-2.5">
            <div className="text-xs font-semibold text-[#0B57D0]">01. Paste or Type Data</div>
            <h3 className="text-base font-semibold text-[#0F172A]">Flexible Separators &amp; Validation</h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              Separate numbers with commas, spaces, tabs, semicolons, or newlines—including negatives and decimals. Non-numeric tokens are flagged clearly and skipped so your math stays accurate.
            </p>
          </div>
          <div className="rounded-lg border border-[#E2E6EC] bg-white p-6 space-y-2.5">
            <div className="text-xs font-semibold text-[#0B57D0]">02. Review Live Metrics &amp; Charts</div>
            <h3 className="text-base font-semibold text-[#0F172A]">Complete Central Tendency &amp; Spread</h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              Inspect mean, median, mode(s), range, sum, count, min, max, Q1–Q3 quartiles, IQR, Tukey outliers, and geometric/harmonic means alongside an interactive Bar Chart or Dot Plot.
            </p>
          </div>
          <div className="rounded-lg border border-[#E2E6EC] bg-white p-6 space-y-2.5">
            <div className="text-xs font-semibold text-[#0B57D0]">03. Explain, Sort &amp; Copy</div>
            <h3 className="text-base font-semibold text-[#0F172A]">Step-by-Step Math &amp; Local History</h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              Follow the worked breakdown tailored to your numbers, switch between ascending, descending, or original order, copy formatted results, and restore past calculations from localStorage.
            </p>
          </div>
        </div>
      </section>

      {/* Mean / Median / Mode Comparison Table */}
      <section id="comparison" className="mx-auto max-w-6xl px-4 sm:px-6 py-12 space-y-6">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
            Mean vs. Median vs. Mode Comparison
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            Choosing the right average prevents misleading summaries. Use this quick reference table to match each formula to your data shape.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#E2E6EC] bg-white">
          <table className="w-full text-left text-sm min-w-[640px]">
            <thead className="bg-[#FAFBFC] border-b border-[#E2E6EC]">
              <tr>
                <th className="py-3.5 px-4 font-semibold text-[#0F172A]">Measure</th>
                <th className="py-3.5 px-4 font-semibold text-[#0F172A]">Formula</th>
                <th className="py-3.5 px-4 font-semibold text-[#0F172A]">Best Used When</th>
                <th className="py-3.5 px-4 font-semibold text-[#0F172A]">Sensitivity to Outliers</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E6EC]">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.measure} className="hover:bg-[#FAFBFC] transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-[#0F172A] whitespace-nowrap">{row.measure}</td>
                  <td className="py-3.5 px-4 font-mono text-xs text-[#0B57D0] whitespace-nowrap">{row.formula}</td>
                  <td className="py-3.5 px-4 text-[#475569]">{row.bestFor}</td>
                  <td className="py-3.5 px-4 text-[#475569]">{row.outlierEffect}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recommended Disclosure Placeholder */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4">
        <RecommendedLink
          title="Recommended Study Guide: Descriptive Statistics Handbook"
          description="Explore a clear companion guide to spreadsheets, data cleaning, and statistical notation (placeholder slot for future vetted educational resources)."
        />
      </div>

      {/* FAQ Section */}
      <section id="faq" className="mx-auto max-w-6xl px-4 sm:px-6 py-12 space-y-6">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-[#475569]">
            Straightforward answers about how averages, quartiles, and browser privacy work.
          </p>
        </div>

        <div className="divide-y divide-[#E2E6EC] rounded-xl border border-[#E2E6EC] bg-white">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#FAFBFC] transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-semibold text-[#0F172A]">{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#64748B] transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-[#475569] leading-relaxed max-w-3xl">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Related Guides & Tools */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
              Related Guides &amp; Calculation Tools
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              In-depth tutorials with worked examples covering every average and spread measure.
            </p>
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B57D0] hover:text-[#0842A0] transition-colors whitespace-nowrap shrink-0"
          >
            Browse all 10 guides
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredGuides.map((article) => (
            <Link
              key={article.slug}
              to={`/blog/${article.slug}`}
              className="group rounded-lg border border-[#E2E6EC] bg-white p-5 hover:border-[#0B57D0] transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="text-xs text-[#64748B]">
                  {article.category} · {article.readTime}
                </div>
                <h3 className="text-base font-semibold text-[#0F172A] group-hover:text-[#0B57D0] transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed line-clamp-3">
                  {article.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B57D0]">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Read guide
              </span>
            </Link>
          ))}
        </div>

        {/* Related tool jump cards */}
        <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            to="/#calculator"
            className="rounded-lg border border-[#E2E6EC] bg-[#FAFBFC] p-4 hover:border-[#0B57D0] transition-colors flex items-start gap-3"
          >
            <CalculatorIcon className="h-5 w-5 text-[#0B57D0] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <div className="text-sm font-semibold text-[#0F172A]">Mean, Median &amp; Mode</div>
              <div className="text-xs text-[#475569] mt-0.5">Standard summary statistics with bar and dot charts.</div>
            </div>
          </Link>
          <Link
            to="/blog/how-to-calculate-weighted-average"
            className="rounded-lg border border-[#E2E6EC] bg-[#FAFBFC] p-4 hover:border-[#0B57D0] transition-colors flex items-start gap-3"
          >
            <CalculatorIcon className="h-5 w-5 text-[#0B57D0] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <div className="text-sm font-semibold text-[#0F172A]">Weighted Average &amp; Grades</div>
              <div className="text-xs text-[#475569] mt-0.5">Compute syllabus percentages, GPA, and unequal group means.</div>
            </div>
          </Link>
          <Link
            to="/blog/range-and-quartiles-explained"
            className="rounded-lg border border-[#E2E6EC] bg-[#FAFBFC] p-4 hover:border-[#0B57D0] transition-colors flex items-start gap-3"
          >
            <CalculatorIcon className="h-5 w-5 text-[#0B57D0] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <div className="text-sm font-semibold text-[#0F172A]">Quartiles, IQR &amp; Outliers</div>
              <div className="text-xs text-[#475569] mt-0.5">Five-number summaries and Tukey 1.5×IQR outlier checks.</div>
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
