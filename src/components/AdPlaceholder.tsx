interface AdPlaceholderProps {
  variant?: 'horizontal' | 'rectangle' | 'inline';
  className?: string;
}

export function AdPlaceholder({ variant = 'horizontal', className = '' }: AdPlaceholderProps) {
  const heightClass =
    variant === 'rectangle'
      ? 'min-h-[250px]'
      : variant === 'inline'
        ? 'min-h-[110px]'
        : 'min-h-[96px]';

  return (
    <aside
      aria-label="Advertisement placeholder"
      className={`w-full rounded-lg border border-dashed border-[#CBD3DF] bg-[#F1F4F8]/70 px-4 py-5 flex flex-col items-center justify-center text-center ${heightClass} ${className}`}
    >
      <span className="text-xs font-medium tracking-wide text-[#64748B]">Advertisement</span>
    </aside>
  );
}
