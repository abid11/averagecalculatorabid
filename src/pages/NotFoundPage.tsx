import { SeoHead } from '../components/SeoHead';
import { SITE_NAME } from '../lib/constants';
import { Link } from '../lib/router';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title={`Page Not Found — ${SITE_NAME}`}
        description="The page you requested could not be found. Return to the free Average Calculator or browse our 10 statistics guides."
        canonicalPath="/"
      />
      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-20 text-center space-y-5">
        <div className="font-mono text-sm font-semibold text-[#0B57D0]">404</div>
        <h1 className="font-display text-3xl font-bold text-[#0F172A]">Page not found</h1>
        <p className="text-sm text-[#475569] leading-relaxed">
          That link does not match any page on {SITE_NAME}. You can jump back to the calculator or browse our 10 statistics guides.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="rounded-md bg-[#0B57D0] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0842A0]"
          >
            Open Calculator
          </Link>
          <Link
            to="/blog"
            className="rounded-md border border-[#CBD3DF] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] hover:bg-[#F1F4F8]"
          >
            Browse Guides
          </Link>
        </div>
      </div>
    </>
  );
}
