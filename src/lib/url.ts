export function getPublicOrigin(): string {
  if (typeof window === 'undefined') {
    return process.env.NEXT_PUBLIC_SITE_URL || 'https://www.fidelitydz.com';
  }
  const host = window.location.hostname;
  if (host.endsWith('.vercel.app') && host.startsWith('fidelitydz')) {
    return 'https://www.fidelitydz.com';
  }
  return window.location.origin;
}
