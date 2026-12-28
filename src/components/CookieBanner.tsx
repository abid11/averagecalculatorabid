import { useEffect, useState } from 'react';
import { STORAGE_COOKIE_KEY } from '../lib/constants';
import { Link } from '../lib/router';

type ConsentState = 'accepted' | 'rejected' | null;

export function CookieBanner() {
  const [consent, setConsent] = useState<ConsentState>('accepted');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = (typeof window !== 'undefined' ? window.localStorage.getItem(STORAGE_COOKIE_KEY) : null);
      if (saved === 'accepted' || saved === 'rejected') {
        setConsent(saved);
      } else {
        setConsent(null);
      }
    } catch {
      setConsent(null);
    }
  }, []);

  const handleChoice = (choice: 'accepted' | 'rejected') => {
    setConsent(choice);
    try {
      window.localStorage.setItem(STORAGE_COOKIE_KEY, choice);
    } catch {
      // Ignore storage quota errors
    }
  };

  if (!mounted || consent !== null) return null;

  return (
    <div
      role="region"
      aria-label="Cookie preferences"
      className="fixed bottom-3 inset-x-3 z-40 mx-auto max-w-3xl rounded-xl border border-[#CBD3DF] bg-white px-4 py-3 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3"
    >
      <p className="text-xs leading-relaxed text-[#475569]">
        We use local storage to save your calculation history and remember your preference. No tracking cookies are active. See our{' '}
        <Link to="/privacy" className="font-medium text-[#0B57D0] underline underline-offset-2 hover:text-[#0842A0]">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => handleChoice('rejected')}
          className="rounded-md border border-[#CBD3DF] bg-white px-3.5 py-2 text-xs font-medium text-[#0F172A] hover:bg-[#F1F4F8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Reject
        </button>
        <button
          type="button"
          onClick={() => handleChoice('accepted')}
          className="rounded-md bg-[#0B57D0] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#0842A0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
