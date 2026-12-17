export { BrandMark as BrandGridIcon } from '../brand';

export function DonateHeartIcon() {
  return (
    <svg className="donate-heart-icon" width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 17.2s-6.5-4.1-6.5-9A3.8 3.8 0 0 1 10 5.4a3.8 3.8 0 0 1 6.5 2.8c0 4.9-6.5 9-6.5 9Z"
        fill="#ffccd5"
        stroke="#ffffff"
        strokeWidth="1.3"
      />
      <path
        d="M10 15.2s-4.6-2.9-4.6-6.5a2.4 2.4 0 0 1 4.6-1 2.4 2.4 0 0 1 4.6 1c0 3.6-4.6 6.5-4.6 6.5Z"
        fill="#ff4d6d"
      />
      <circle cx="15.5" cy="4.2" r="1.2" fill="#ffb900" />
    </svg>
  );
}

export function HamburgerIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M2 4.5h14M2 9h14M2 13.5h14" />
    </svg>
  );
}

export function SearchIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="7" cy="7" r="4.5" />
      <path d="M10.5 10.5L14 14" />
    </svg>
  );
}

export function DownloadArrowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 3v10m0 0l-4-4m4 4l4-4M4 16.5h12" />
    </svg>
  );
}
