import { useEffect, useRef, useState } from 'react';
import { BRAND } from '../brand';

export default function DonateQrDrawer({ navigate }) {
  const [open, setOpen] = useState(false);
  const drawerRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    function onDocClick(e) {
      if (
        open &&
        drawerRef.current &&
        !drawerRef.current.contains(e.target) &&
        btnRef.current &&
        !btnRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    }
    function onKey(e) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <div ref={drawerRef} className={`qr-drawer${open ? ' open' : ''}`} aria-hidden={!open} aria-label="Donate QR code">
        <div className="qr-drawer__header">
          <div>
            <strong>Scan to Donate</strong>
            <p>Instant UPI / QR support</p>
          </div>
          <button type="button" className="search-close-x" aria-label="Close QR popup" onClick={() => setOpen(false)}>
            ×
          </button>
        </div>

        <div className="qr-frame" aria-label="Donation QR code">
          <svg viewBox="0 0 120 120" width="148" height="148" role="img" aria-label="QR Code for donation">
            <rect width="120" height="120" rx="8" fill="#ffffff" />
            <rect x="10" y="10" width="28" height="28" rx="4" fill="none" stroke="#0f172a" strokeWidth="4" />
            <rect x="18" y="18" width="12" height="12" rx="2" fill="#0067b8" />
            <rect x="82" y="10" width="28" height="28" rx="4" fill="none" stroke="#0f172a" strokeWidth="4" />
            <rect x="90" y="18" width="12" height="12" rx="2" fill="#0067b8" />
            <rect x="10" y="82" width="28" height="28" rx="4" fill="none" stroke="#0f172a" strokeWidth="4" />
            <rect x="18" y="90" width="12" height="12" rx="2" fill="#0067b8" />
            <g fill="#0f172a">
              <rect x="46" y="12" width="6" height="6" rx="1" />
              <rect x="58" y="12" width="6" height="6" rx="1" />
              <rect x="70" y="12" width="6" height="6" rx="1" />
              <rect x="46" y="24" width="6" height="6" rx="1" />
              <rect x="64" y="24" width="6" height="6" rx="1" />
              <rect x="52" y="34" width="6" height="6" rx="1" />
              <rect x="12" y="46" width="6" height="6" rx="1" />
              <rect x="24" y="46" width="6" height="6" rx="1" />
              <rect x="34" y="52" width="6" height="6" rx="1" />
              <rect x="12" y="64" width="6" height="6" rx="1" />
              <rect x="28" y="64" width="6" height="6" rx="1" />
              <rect x="46" y="46" width="8" height="8" rx="2" fill="#0067b8" />
              <rect x="66" y="46" width="8" height="8" rx="2" fill="#00a4ef" />
              <rect x="46" y="66" width="8" height="8" rx="2" fill="#7fba00" />
              <rect x="66" y="66" width="8" height="8" rx="2" fill="#ffb900" />
              <rect x="82" y="46" width="6" height="6" rx="1" />
              <rect x="94" y="46" width="6" height="6" rx="1" />
              <rect x="104" y="54" width="6" height="6" rx="1" />
              <rect x="82" y="64" width="6" height="6" rx="1" />
              <rect x="98" y="68" width="6" height="6" rx="1" />
              <rect x="46" y="84" width="6" height="6" rx="1" />
              <rect x="60" y="84" width="6" height="6" rx="1" />
              <rect x="74" y="84" width="6" height="6" rx="1" />
              <rect x="86" y="84" width="6" height="6" rx="1" />
              <rect x="102" y="84" width="6" height="6" rx="1" />
              <rect x="52" y="98" width="6" height="6" rx="1" />
              <rect x="68" y="98" width="6" height="6" rx="1" />
              <rect x="84" y="98" width="6" height="6" rx="1" />
              <rect x="98" y="98" width="10" height="10" rx="2" />
            </g>
          </svg>
        </div>

        <div className="qr-upi">
          UPI ID: <code>{BRAND.supportUpi}</code>
        </div>
        <a
          href="/donate"
          className="btn btn-primary"
          style={{ width: '100%', fontSize: '0.86rem' }}
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
            navigate('/donate');
          }}
        >
          Open Full Donate Page →
        </a>
      </div>

      <div className="floating-actions">
        <button
          ref={btnRef}
          type="button"
          className="floating-pill"
          aria-expanded={open}
          onClick={(e) => {
            e.stopPropagation();
            setOpen((v) => !v);
          }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <rect x="2" y="2" width="4.5" height="4.5" rx="0.8" />
            <rect x="9.5" y="2" width="4.5" height="4.5" rx="0.8" />
            <rect x="2" y="9.5" width="4.5" height="4.5" rx="0.8" />
            <path d="M9.5 9.5h2v2h-2zM12 12h2v2h-2zM9.5 13.5h1.5" />
          </svg>
          <span>Donate QR</span>
        </button>
      </div>
    </>
  );
}
