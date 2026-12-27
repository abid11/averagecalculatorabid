import { ExternalLink } from 'lucide-react';

interface RecommendedLinkProps {
  title: string;
  description: string;
  className?: string;
}

export function RecommendedLink({ title, description, className = '' }: RecommendedLinkProps) {
  return (
    <div
      className={`rounded-lg border border-[#E2E6EC] bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${className}`}
    >
      <div className="space-y-1">
        <div className="text-xs font-medium text-[#64748B]">
          Recommended · Affiliate disclosure: placeholder link, no paid relationship active
        </div>
        <div className="text-sm font-semibold text-[#0F172A]">{title}</div>
        <p className="text-xs text-[#475569] max-w-xl leading-relaxed">{description}</p>
      </div>
      <a
        href="#"
        rel="nofollow sponsored"
        onClick={(e) => e.preventDefault()}
        className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#CBD3DF] bg-[#F7F8FA] px-4 py-2 text-xs font-medium text-[#0F172A] hover:bg-[#EEF4FF] hover:border-[#0B57D0] hover:text-[#0B57D0] transition-colors whitespace-nowrap shrink-0"
      >
        View Resource
        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </div>
  );
}
