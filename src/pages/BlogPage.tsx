import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { SeoHead } from '../components/SeoHead';
import { ARTICLES, getArticleWordCount } from '../data/articles';
import { buildCanonicalUrl } from '../lib/constants';
import { Link } from '../lib/router';

const CATEGORIES = ['All', 'Foundations', 'Analysis', 'Applied Math', 'Real World', 'Advanced', 'Students'];

const BLOG_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'Average Calculator Statistics Guides',
  url: buildCanonicalUrl('/blog'),
  description:
    'Ten plain-English guides covering mean, median, mode, weighted average, quartiles, outliers, geometric mean, and grade calculations.',
  blogPost: ARTICLES.map((article) => ({
    '@type': 'BlogPosting',
    headline: article.title,
    url: buildCanonicalUrl(`/blog/${article.slug}`),
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    description: article.description,
  })),
};

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filtered =
    selectedCategory === 'All'
      ? ARTICLES
      : ARTICLES.filter((article) => article.category === selectedCategory);

  return (
    <>
      <SeoHead
        title="Statistics & Average Guides — Average Calculator Blog"
        description="Browse 10 complete tutorials with formulas and worked examples on mean, median, mode, weighted averages, quartiles, outliers, geometric mean, and grades."
        canonicalPath="/blog"
        ogType="website"
        jsonLd={BLOG_JSON_LD}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-12 space-y-8">
        <header className="max-w-3xl space-y-3">
          <div className="text-xs font-medium text-[#64748B]">Guides · 10 Complete Tutorials</div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
            Average &amp; Statistics Guides
          </h1>
          <p className="text-base text-[#475569] leading-relaxed">
            Practical, example-driven guides explaining how each average works, when to use median over mean, and how to avoid the most common calculation errors.
          </p>
        </header>

        {/* Functional category filter segmented bar */}
        <div
          role="group"
          aria-label="Filter guides by topic"
          className="flex flex-wrap items-center gap-1.5 border-b border-[#E2E6EC] pb-4"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0B57D0] text-white'
                    : 'bg-white border border-[#E2E6EC] text-[#475569] hover:border-[#0B57D0] hover:text-[#0B57D0]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="group rounded-xl border border-[#E2E6EC] bg-white p-6 flex flex-col justify-between gap-4 hover:border-[#0B57D0] transition-colors"
            >
              <div className="space-y-2.5">
                <div className="text-xs text-[#64748B]">
                  {article.category} · {article.readTime} · {getArticleWordCount(article)} words
                </div>
                <h2 className="font-display text-xl font-bold text-[#0F172A] group-hover:text-[#0B57D0] transition-colors leading-snug">
                  <Link to={`/blog/${article.slug}`}>{article.title}</Link>
                </h2>
                <p className="text-sm text-[#475569] leading-relaxed">{article.description}</p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-[#F1F4F8] text-xs">
                <span className="text-[#64748B]">Updated {article.dateModified}</span>
                <Link
                  to={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-[#0B57D0] hover:text-[#0842A0]"
                >
                  Read article
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <AdPlaceholder variant="horizontal" />
      </div>
    </>
  );
}
