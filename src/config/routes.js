import { BRAND } from '../brand';

export const ROUTE_TITLES = {
  '/': `${BRAND.name} — ${BRAND.tagline}`,
  '/safedrivecleaner': 'SafeDrive Cleaner v3.3.6 — Windows C# WPF + Rust Disk Utility',
  '/autorefreshrate': 'AutomateHZ — Auto Refresh Rate Switcher for Gaming Laptops',
  '/platform': 'Platform — Desktop, AI & Cloud Ecosystem',
  '/releases': 'Releases & Resources — Downloads & Changelogs',
  '/support': 'Support Center — Help, FAQs & Troubleshooting',
  '/donate': `Donate — ${BRAND.name}`,
  '/docs': `Docs — ${BRAND.name} App Portal`,
  '/login': `Sign In — ${BRAND.accountName}`,
  '/profile': `Profile — ${BRAND.accountName}`,
};

export const ROUTE_FAVICONS = {
  '/': BRAND.assets.icon,
  '/safedrivecleaner': '/assets/apps/safedrive-icon.png',
  '/autorefreshrate': '/assets/apps/automatehz-icon.png',
};

export function normalizePath(p) {
  if (!p) return '/';
  const cleaned = p.replace(/\/+$/, '');
  return cleaned || '/';
}
