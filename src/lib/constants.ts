export const SITE_URL = 'https://averagecalculatorabid.vercel.app';
export const SITE_NAME = 'Average Calculator';
export const CONTACT_EMAIL = 'm.huzaifa1abid@gmail.com';
export const STORAGE_HISTORY_KEY = 'avgcalc_history_v1';
export const STORAGE_COOKIE_KEY = 'avgcalc_cookie_consent_v1';

export function buildCanonicalUrl(path: string): string {
  const clean = path === '/' ? '/' : path.replace(/\/+$/, '');
  return `${SITE_URL}${clean}`;
}
