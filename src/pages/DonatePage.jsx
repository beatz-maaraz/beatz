import { useState } from 'react';
import PortalHeader from '../components/PortalHeader';
import { DonateHeartIcon } from '../components/Icons';
import { BRAND } from '../brand';

const IMPACT_TIERS = [
  [5000, 'Sponsors a full major release cycle and priority roadmap vote.'],
  [2500, 'Covers full cross-browser testing and documentation updates.'],
  [1000, 'Funds a new open-source app module and weekly updates.'],
  [50, 'Covers edge CDN bandwidth and keeps our apps free for everyone.'],
];

const CONFETTI_COLORS = ['#0067b8', '#ffb900', '#7fba00', '#f25022', '#00a4ef', '#e11d48'];

const PAY_OPTIONS = [
  {
    id: 'UPI',
    label: 'UPI',
    icon: (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path d="M9 1.5L3.5 9H8l-1 5.5L12.5 7H8l1-5.5Z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'Card',
    label: 'Card',
    icon: (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <rect x="1.5" y="3.5" width="13" height="9" rx="1.5" /><path d="M1.5 6.5h13" />
      </svg>
    ),
  },
  {
    id: 'NetBanking',
    label: 'NetBanking',
    icon: (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M2 6h12L8 2.2 2 6ZM3.5 6v5.5M8 6v5.5M12.5 6v5.5M2 13.5h12" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function DonatePage({ navigate }) {
  const [amount, setAmount] = useState(1000);
  const [payMethod, setPayMethod] = useState('UPI');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [totalRaised, setTotalRaised] = useState(68500);
  const [supporters, setSupporters] = useState(142);

  const impactText = (IMPACT_TIERS.find(([min]) => amount >= min) || IMPACT_TIERS[IMPACT_TIERS.length - 1])[1];
  const progressPct = Math.min(100, (totalRaised / 100000) * 100);

  function handleSubmit(e) {
    e.preventDefault();
    const val = Number(amount) || 0;
    setTotalRaised((prev) => prev + val);
    setSupporters((prev) => prev + 1);
    setSubmitted(true);
  }

  return (
    <>
      <a href="#donate-main" className="sr-only">Skip to donation form</a>
      <PortalHeader navigate={navigate} activeRoute="/donate" />

      <main id="donate-main">
        <section className="donate-hero">
          <div className="container donate-grid">
            <div>
              <span className="badge">Community Funded</span>
              <h1 className="hero__title">Fuel the next generation of open apps</h1>
              <p className="hero__desc">
                Your contribution keeps our app suite fast, ad-free, and accessible to developers and teams everywhere.
              </p>

              <div className="goal-box">
                <div className="goal-box__top">
                  <strong>₹{totalRaised.toLocaleString('en-IN')} raised</strong>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ color: 'var(--text-muted)' }}>of ₹1,00,000</span>
                    <span className="goal-pct-chip">{progressPct.toFixed(1)}%</span>
                  </div>
                </div>
                <div className="goal-bar">
                  <div className="goal-bar__fill" style={{ width: `${progressPct}%` }} />
                </div>
                <div className="goal-meta">{supporters} supporters · 100% transparent release funding</div>
              </div>

              <ul className="perks-list">
                <li>
                  <span className="perk-check" aria-hidden="true">
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M3 8.5l3 3 7-7" /></svg>
                  </span>
                  Zero ads, zero trackers across every app
                </li>
                <li>
                  <span className="perk-check" aria-hidden="true">
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M3 8.5l3 3 7-7" /></svg>
                  </span>
                  Directly funds cloud infrastructure &amp; SDK updates
                </li>
                <li>
                  <span className="perk-check" aria-hidden="true">
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M3 8.5l3 3 7-7" /></svg>
                  </span>
                  Instant receipt &amp; supporter recognition
                </li>
              </ul>

              <a
                href="/"
                className="btn btn-outline donate-back-btn"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                }}
              >
                ← Back to App Portal
              </a>
            </div>

            <form className="donate-card" onSubmit={handleSubmit}>
              {!submitted ? (
                <div style={{ display: 'grid', gap: 18 }}>
                  <div className="donate-card__header">
                    <h2 style={{ fontSize: '1.3rem' }}>Make a contribution</h2>
                    <span className="currency-pill">INR (₹)</span>
                  </div>

                  <div className="amount-grid" role="group" aria-label="Preset amounts">
                    {[500, 1000, 2500, 5000].map((val) => (
                      <button
                        key={val}
                        type="button"
                        className={`amount-btn${Number(amount) === val ? ' active' : ''}`}
                        onClick={() => setAmount(val)}
                      >
                        {val === 1000 && <span className="popular-tag">Popular</span>}
                        ₹{val.toLocaleString('en-IN')}
                      </button>
                    ))}
                  </div>

                  <div className="impact-pill">{impactText}</div>

                  <label className="donate-field">
                    Custom Amount (INR)
                    <input
                      type="number"
                      min="50"
                      value={amount}
                      onChange={(e) => setAmount(Number(e.target.value))}
                      required
                    />
                  </label>

                  <div className="donate-field">
                    <span>Payment Method</span>
                    <div className="pay-methods" role="group" aria-label="Payment method">
                      {PAY_OPTIONS.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          className={`pay-btn${payMethod === m.id ? ' active' : ''}`}
                          onClick={() => setPayMethod(m.id)}
                        >
                          {m.icon}
                          <span>{m.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="donate-field">
                    Supporter Note (Optional)
                    <input
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Keep building awesome apps!"
                    />
                  </label>

                  <button type="submit" className="btn btn-primary donate-submit-btn" id="donateSubmitBtn">
                    <DonateHeartIcon />
                    <span>Donate ₹{(Number(amount) || 0).toLocaleString('en-IN')} via {payMethod}</span>
                  </button>

                  <div className="donate-trust">
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <rect x="3" y="7" width="10" height="7" rx="1.5" /><path d="M5 7V5a3 3 0 0 1 6 0v2" />
                    </svg>
                    <span>Encrypted checkout · 100% goes to app development</span>
                  </div>
                </div>
              ) : (
                <div className="donate-status visible" role="status">
                  <div className="confetti-burst" aria-hidden="true">
                    {Array.from({ length: 32 }).map((_, i) => {
                      const angle = (Math.PI * 2 * i) / 32;
                      const dist = 70 + (i % 5) * 22;
                      return (
                        <span
                          key={i}
                          className="confetti-piece"
                          style={{
                            '--tx': `${Math.cos(angle) * dist}px`,
                            '--ty': `${Math.sin(angle) * dist - 24}px`,
                            '--rot': `${(i * 47) % 540}deg`,
                            background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
                            animationDelay: `${(i % 6) * 0.03}s`,
                          }}
                        />
                      );
                    })}
                  </div>
                  <div className="gratitude-emblem" aria-hidden="true">
                    <div className="gratitude-ripple" />
                    <div className="gratitude-ripple gratitude-ripple--delay" />
                    <span className="gratitude-spark gratitude-spark--1">✦</span>
                    <span className="gratitude-spark gratitude-spark--2">★</span>
                    <span className="gratitude-spark gratitude-spark--3">✦</span>
                    <div className="gratitude-medal">
                      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path className="gratitude-check" d="M20 6L9 17l-5-5" />
                      </svg>
                    </div>
                  </div>
                  <span className="supporter-chip">Supporter #{supporters} · Thank You!</span>
                  <h3 style={{ fontSize: '1.35rem', marginTop: 2 }}>Contribution Celebrated!</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '34ch' }}>
                    Your generous ₹{(Number(amount) || 0).toLocaleString('en-IN')} contribution via {payMethod} means the world to us.
                    {note.trim() ? ` (“${note.trim()}”)` : ''}
                  </p>
                  <p className="heartfelt-note">
                    “Because of kindness like yours, these apps stay free, open, and built with care for everyone. Every update we ship carries your support forward.”
                  </p>
                </div>
              )}
            </form>
          </div>
        </section>

        <section className="container impact-section" aria-label="Where your support goes">
          <div className="impact-section__head">
            <span className="badge">Transparent Allocation</span>
            <h2>Where your contribution goes</h2>
            <p>Every rupee goes directly into hosting, native Windows utilities, and free open documentation.</p>
          </div>

          <div className="impact-grid">
            <div className="impact-item reveal">
              <div className="impact-item__top">
                <span className="impact-icon-badge" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M6.5 19h11a4.5 4.5 0 0 0 .9-8.9A5.5 5.5 0 0 0 7.7 8.4 4 4 0 0 0 6.5 19Z" />
                  </svg>
                </span>
                <span className="impact-pct-chip">40% Allocation</span>
              </div>
              <h3>Edge &amp; Cloud Hosting</h3>
              <p>Keeps all web apps, APIs, installer mirrors, and releases fast with 99.9% uptime.</p>
            </div>

            <div className="impact-item reveal">
              <div className="impact-item__top">
                <span className="impact-icon-badge" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="8" rx="1.5" />
                    <rect x="3" y="13" width="8" height="8" rx="1.5" /><rect x="13" y="13" width="8" height="8" rx="1.5" />
                  </svg>
                </span>
                <span className="impact-pct-chip">40% Allocation</span>
              </div>
              <h3>New App Releases</h3>
              <p>Accelerates SafeDrive Cleaner &amp; AutomateHZ builds, code signing, and cross-platform polish.</p>
            </div>

            <div className="impact-item reveal">
              <div className="impact-item__top">
                <span className="impact-icon-badge" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
                  </svg>
                </span>
                <span className="impact-pct-chip">20% Allocation</span>
              </div>
              <h3>Open Documentation</h3>
              <p>Maintains clear guides, starter kits, and free templates for developers everywhere.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-bottom" style={{ borderTop: 'none', paddingTop: 0 }}>
            <div>{BRAND.name} Community Support · 100% Transparent Release Funding</div>
            <div className="footer-legal">
              <a href="/" onClick={(e) => { e.preventDefault(); navigate('/'); }}>App Portal</a>
              <a href="/safedrivecleaner" onClick={(e) => { e.preventDefault(); navigate('/safedrivecleaner'); }}>SafeDrive Cleaner</a>
              <a href="/autorefreshrate" onClick={(e) => { e.preventDefault(); navigate('/autorefreshrate'); }}>AutomateHZ</a>
              <a href="/docs" onClick={(e) => { e.preventDefault(); navigate('/docs'); }}>Docs</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
