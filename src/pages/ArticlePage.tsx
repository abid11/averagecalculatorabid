import { ArrowLeft, ArrowRight, Calculator as CalculatorIcon } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { RecommendedLink } from '../components/RecommendedLink';
import { SeoHead } from '../components/SeoHead';
import { BlogArticle, getArticleBySlug, getArticleWordCount } from '../data/articles';
import { buildCanonicalUrl, SITE_NAME } from '../lib/constants';
import { Link } from '../lib/router';

interface ArticlePageProps {
  article: BlogArticle;
}

export function ArticlePage({ article }: ArticlePageProps) {
  const related = article.relatedSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((a): a is BlogArticle => Boolean(a));

  const wordCount = getArticleWordCount(article);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    wordCount,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': buildCanonicalUrl(`/blog/${article.slug}`),
    },
    author: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: buildCanonicalUrl('/'),
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: buildCanonicalUrl('/'),
    },
  };

  return (
    <>
      <SeoHead
        title={`${article.metaTitle} | ${SITE_NAME}`}
        description={article.description}
        canonicalPath={`/blog/${article.slug}`}
        ogType="article"
        jsonLd={jsonLd}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#64748B] flex flex-wrap items-center gap-2">
          <Link to="/" className="hover:text-[#0B57D0]">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/blog" className="hover:text-[#0B57D0]">Blog</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#0F172A] truncate max-w-xs sm:max-w-md">{article.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <article className="lg:col-span-8 space-y-8">
            <header className="space-y-3 border-b border-[#E2E6EC] pb-6">
              <div className="text-xs font-medium text-[#64748B]">
                {article.category} · {article.readTime} · {wordCount} words · Updated {article.dateModified}
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] leading-tight">
                {article.title}
              </h1>
              <p className="text-base sm:text-lg text-[#475569] leading-relaxed">{article.intro}</p>
            </header>

            <div className="space-y-8">
              {article.sections.map((section, idx) => (
                <section key={section.heading} className="space-y-3.5">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight">
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="text-[15px] sm:text-base text-[#334155] leading-[1.72] max-w-[72ch]">
                      {p}
                    </p>
                  ))}

                  {section.formula && (
                    <div className="rounded-lg border border-[#CBD3DF] bg-[#F1F4F8] px-4 py-3 font-mono text-sm font-medium text-[#0F172A] overflow-x-auto">
                      {section.formula}
                    </div>
                  )}

                  {section.example && (
                    <div className="rounded-lg border border-[#C7DCFF] bg-[#EEF4FF]/60 p-4 space-y-2">
                      <div className="text-xs font-semibold text-[#0842A0]">{section.example.title}</div>
                      <ul className="space-y-1 font-mono text-xs sm:text-[13px] text-[#0F172A] leading-relaxed">
                        {section.example.lines.map((line, lIdx) => (
                          <li key={lIdx}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {section.bullets && (
                    <ul className="list-disc pl-5 space-y-1.5 text-[15px] text-[#334155] leading-relaxed max-w-[70ch]">
                      {section.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  )}

                  {section.internalLink && (
                    <div className="pt-1">
                      <Link
                        to={section.internalLink.to}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B57D0] hover:text-[#0842A0] underline underline-offset-4"
                      >
                        {section.internalLink.label}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  )}

                  {idx === 1 && (
                    <div className="pt-2">
                      <AdPlaceholder variant="inline" />
                    </div>
                  )}
                </section>
              ))}
            </div>

            <RecommendedLink
              title="Recommended Reference: Everyday Statistics Cheat Sheet"
              description="Keep key formulas for mean, median, mode, weighted average, quartiles, and growth rates handy (placeholder link, no active affiliate partnership)."
            />

            <div className="pt-6 border-t border-[#E2E6EC] flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#475569] hover:text-[#0B57D0]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                All 10 guides
              </Link>
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#0B57D0] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0842A0] transition-colors"
              >
                <CalculatorIcon className="h-3.5 w-3.5" aria-hidden="true" />
                Open Average Calculator
              </Link>
            </div>
          </article>

          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="rounded-xl border border-[#E2E6EC] bg-white p-5 space-y-3">
              <h3 className="text-sm font-semibold text-[#0F172A]">Try It Live</h3>
              <p className="text-xs text-[#475569] leading-relaxed">
                Paste any numbers to check mean, median, mode, range, quartiles, geometric mean, and weighted average right inside your browser.
              </p>
              <Link
                to="/"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[#0B57D0] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0842A0] transition-colors"
              >
                Launch Free Calculator
              </Link>
            </div>

            {related.length > 0 && (
              <div className="rounded-xl border border-[#E2E6EC] bg-white p-5 space-y-3">
                <h3 className="text-sm font-semibold text-[#0F172A]">Related Guides</h3>
                <ul className="divide-y divide-[#F1F4F8]">
                  {related.map((item) => (
                    <li key={item.slug} className="py-2.5 first:pt-0 last:pb-0">
                      <Link
                        to={`/blog/${item.slug}`}
                        className="block space-y-1 group"
                      >
                        <div className="text-sm font-medium text-[#0F172A] group-hover:text-[#0B57D0] leading-snug">
                          {item.title}
                        </div>
                        <div className="text-xs text-[#64748B]">
                          {item.category} · {item.readTime}
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <AdPlaceholder variant="rectangle" />
          </aside>
        </div>
      </div>
    </>
  );
}
