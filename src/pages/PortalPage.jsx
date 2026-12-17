import { useEffect, useState } from 'react';
import PortalHeader from '../components/PortalHeader';
import { BRAND } from '../brand';

const FEATURED_CARDS = [
  {
    id: 'sdc',
    kicker: 'Windows Utility · v3.3.6',
    title: 'SafeDrive Cleaner',
    desc: 'Windows C# WPF + Rust disk analyzer for safe C: cache wiping and duplicate detection.',
    cta: 'View app',
    route: '/safedrivecleaner',
    image: '/assets/web/card-safedrive.jpg',
    appIcon: '/assets/apps/safedrive-icon.png',
    chipLabel: 'SafeDrive Cleaner',
    darkChip: false,
  },
  {
    id: 'arr',
    kicker: 'Gaming Display · AUTO HZ',
    title: 'AutomateHZ · Refresh Switcher',
    desc: 'Python + Win32 tray utility that switches laptop refresh rates between AC power and battery.',
    cta: 'View app',
    route: '/autorefreshrate',
    image: '/assets/web/card-automatehz.jpg',
    appIcon: '/assets/apps/automatehz-icon.png',
    chipLabel: 'AutomateHZ · 165Hz',
    darkChip: true,
  },
  {
    id: 'flagship',
    kicker: 'Enterprise Suite',
    title: 'Flagship Edition X',
    desc: 'Maximum throughput and low-latency performance for demanding workloads.',
    cta: 'View specs',
    image: '/assets/web/card-flagship.jpg',
  },
  {
    id: 'compact',
    kicker: 'Portable Core',
    title: 'Compact Edition S',
    desc: 'Lightweight, fast-booting runtime built for everyday productivity.',
    cta: 'Get started',
    image: '/assets/web/card-compact.jpg',
  },
];

const PLATFORM_CARDS = [
  {
    id: 'cli',
    kicker: 'Developer Kit',
    title: 'Desktop & CLI Tools',
    desc: 'Fast local utilities and cross-platform tools built for everyday workflows.',
    cta: 'Learn more',
    image: '/assets/web/card-cli-tools.jpg',
  },
  {
    id: 'copilot',
    kicker: 'Intelligent Automation',
    title: 'AI Workflow Copilot',
    desc: 'Automate repetitive tasks and surface insights directly inside your apps.',
    cta: 'Learn more',
    image: '/assets/web/card-ai-copilot.jpg',
  },
  {
    id: 'cloud',
    kicker: 'Cloud Infrastructure',
    title: 'Limitless Cloud Scale',
    desc: 'Deploy resilient services that adapt automatically to traffic spikes.',
    cta: 'Get started',
    image: '/assets/web/card-cloud-scale.jpg',
  },
  {
    id: 'collab',
    kicker: 'Connected Workspace',
    title: 'Team Collaboration Hub',
    desc: 'Real-time chat, video, and shared workspaces in a single connected portal.',
    cta: 'Find your plan',
    image: '/assets/web/card-collab-hub.jpg',
  },
];

export default function PortalPage({ navigate }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 2);
    }, 3500);
    return () => clearInterval(id);
  }, [playing, activeSlide]);

  const q = searchQuery.trim().toLowerCase();
  const filterCard = (c) => !q || `${c.kicker} ${c.title} ${c.desc}`.toLowerCase().includes(q);
  const visibleFeatured = FEATURED_CARDS.filter(filterCard);
  const visiblePlatform = PLATFORM_CARDS.filter(filterCard);
  const totalMatches = visibleFeatured.length + visiblePlatform.length;

  return (
    <>
      <a href="#main-content" className="sr-only">Skip to main content</a>
      <PortalHeader
        navigate={navigate}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        matchCount={totalMatches}
        activeRoute="/"
      />

      <main id="main-content">
        {/* Hero Carousel */}
        <section className="hero" aria-label="Featured products and announcements">
          <div
            className="hero__track"
            style={{ transform: `translate3d(-${activeSlide * 100}%, 0, 0)` }}
          >
            <article className={`hero__slide${activeSlide === 0 ? ' active' : ''}`}>
              <div className="container hero__slide-grid">
                <div>
                  <span className="badge">New Release</span>
                  <h1 className="hero__title">Your flagship product headline goes here</h1>
                  <p className="hero__desc">
                    Clean two-column hero structure with badge, display heading, concise value proposition, and primary call-to-action—ready to bind to your app&apos;s data.
                  </p>
                  <a href="#featured" className="btn btn-primary">Explore lineup</a>
                </div>
                <div className="hero__visual">
                  <div className="hero__mockup">
                    <div className="mockup-bar"><span /><span /><span /></div>
                    <div className="mockup-body">
                      <img src="/assets/web/card-safedrive.jpg" alt="SafeDrive Cleaner Studio Preview" />
                      <div className="mockup-overlay-badge">
                        <img src="/assets/apps/safedrive-icon.png" alt="" />
                        <span>SafeDrive Cleaner v3.3.6</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <article className={`hero__slide${activeSlide === 1 ? ' active' : ''}`}>
              <div className="container hero__slide-grid">
                <div>
                  <span className="badge">AI Powered</span>
                  <h1 className="hero__title">Go further with your AI workspace</h1>
                  <p className="hero__desc">
                    Second carousel slide preserving the exact slideshow controls (Previous, Play/Pause, Slide Dots, Next) for multi-feature announcements.
                  </p>
                  <a href="#platform" className="btn btn-primary">Compare plans</a>
                </div>
                <div className="hero__visual">
                  <div className="hero__mockup">
                    <div className="mockup-bar"><span /><span /><span /></div>
                    <div className="mockup-body">
                      <img src="/assets/web/card-ai-copilot.jpg" alt="AI Workflow Copilot Preview" />
                      <div className="mockup-overlay-badge">
                        <span>AI Workflow Copilot · Suite</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        <div className={`hero__controls${!playing ? ' is-paused' : ''}`} id="heroControls" role="region" aria-label="Carousel controls">
          <button
            type="button"
            className="icon-btn carousel-arrow carousel-arrow--prev"
            aria-label="Previous slide"
            onClick={() => setActiveSlide((prev) => (prev - 1 + 2) % 2)}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M10 3.5L5.5 8l4.5 4.5" />
            </svg>
          </button>
          <button
            type="button"
            className="icon-btn carousel-play-btn"
            aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
            onClick={() => setPlaying((v) => !v)}
          >
            <svg className="icon-pause" width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <rect x="3.5" y="2.5" width="3" height="11" rx="1" />
              <rect x="9.5" y="2.5" width="3" height="11" rx="1" />
            </svg>
            <svg className="icon-play" width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M4.5 2.8a.7.7 0 0 1 1.06-.6l8 5.2a.7.7 0 0 1 0 1.2l-8 5.2a.7.7 0 0 1-1.06-.6V2.8Z" />
            </svg>
          </button>
          {[0, 1].map((idx) => (
            <button
              key={activeSlide === idx ? `${idx}-active` : idx}
              type="button"
              className={`dot${activeSlide === idx ? ' active' : ''}`}
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setActiveSlide(idx)}
            />
          ))}
          <button
            type="button"
            className="icon-btn carousel-arrow carousel-arrow--next"
            aria-label="Next slide"
            onClick={() => setActiveSlide((prev) => (prev + 1) % 2)}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 3.5L10.5 8 6 12.5" />
            </svg>
          </button>
        </div>

        {/* Quick Links */}
        <nav className="container quick-links" id="categories" aria-label="Product categories">
          <div className="quick-links__grid">
            <a href="#featured" className="quick-link">
              <span className="quick-link__icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><rect x="3" y="3" width="8" height="8" rx="1" /><rect x="13" y="3" width="8" height="8" rx="1" /><rect x="3" y="13" width="8" height="8" rx="1" /><rect x="13" y="13" width="8" height="8" rx="1" /></svg>
              </span>
              <span>Core Apps</span>
            </a>
            <a href="#featured" className="quick-link">
              <span className="quick-link__icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><rect x="3" y="5" width="18" height="12" rx="2" /><path d="M2 19h20" /></svg>
              </span>
              <span>Pro Tools</span>
            </a>
            <a href="#highlight" className="quick-link">
              <span className="quick-link__icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M6.5 19h11a4.5 4.5 0 0 0 .9-8.9A5.5 5.5 0 0 0 7.7 8.4 4 4 0 0 0 6.5 19Z" /></svg>
              </span>
              <span>Cloud OS</span>
            </a>
            <a href="#platform" className="quick-link">
              <span className="quick-link__icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><rect x="4" y="4" width="16" height="11" rx="1.5" /><path d="M8 20h8M12 15v5" /></svg>
              </span>
              <span>Devices &amp; SDK</span>
            </a>
          </div>
        </nav>

        {/* Primary 4-Card Grid */}
        <section className="container section-block" id="featured">
          <div className="cards-grid">
            {visibleFeatured.map((c) => (
              <article key={c.id} className="card">
                <div className="card__media">
                  <img className="card__img" src={c.image} alt={c.title} loading="lazy" />
                  {c.appIcon && (
                    <span className={`card__app-chip${c.darkChip ? ' card__app-chip--dark' : ''}`}>
                      <img src={c.appIcon} alt="" />
                      <span>{c.chipLabel}</span>
                    </span>
                  )}
                </div>
                <div className="card__body">
                  <span className="card__kicker">{c.kicker}</span>
                  <h2 className="card__title">{c.title}</h2>
                  <p className="card__desc">{c.desc}</p>
                  <div className="card__footer">
                    {c.route ? (
                      <a
                        href={c.route}
                        className="btn btn-primary"
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(c.route);
                        }}
                      >
                        {c.cta}
                      </a>
                    ) : (
                      <a href="#featured" className="btn btn-primary">{c.cta}</a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Highlight Banner */}
        <section className="container" id="highlight">
          <div className="feature-banner">
            <div>
              <h2>Designed for life today — and tomorrow</h2>
              <p>Full-width high-contrast highlight banner for your flagship platform, OS, or major product announcement.</p>
              <a href="#platform" className="btn btn-primary">Check compatibility</a>
            </div>
            <div className="feature-banner__art">
              <img src="/assets/web/card-cloud-scale.jpg" alt="Cloud Platform Architecture Visual" loading="lazy" />
            </div>
          </div>
        </section>

        {/* Platform & Tools Grid */}
        <section className="container section-block" id="platform">
          <h2 className="section-heading">Platform &amp; Tools</h2>
          <div className="cards-grid">
            {visiblePlatform.map((c) => (
              <article key={c.id} className="card">
                <div className="card__media">
                  <img className="card__img" src={c.image} alt={c.title} loading="lazy" />
                </div>
                <div className="card__body">
                  <span className="card__kicker">{c.kicker}</span>
                  <h3 className="card__title">{c.title}</h3>
                  <p className="card__desc">{c.desc}</p>
                  <div className="card__footer"><a href="/platform" className="btn btn-primary" onClick={(e) => { e.preventDefault(); navigate('/platform'); }}>{c.cta}</a></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Releases & Resources Banner */}
        <section className="container" id="updates">
          <div className="feature-banner feature-banner--editorial">
            <div>
              <h2>Impact &amp; Sustainability Story</h2>
              <p>Secondary editorial banner slot for mission updates, open-source initiatives, or annual reports.</p>
              <a href="/releases" className="btn btn-primary" onClick={(e) => { e.preventDefault(); navigate('/releases'); }}>
                Browse Releases
              </a>
            </div>
            <div className="feature-banner__art">
              <img src="/assets/web/card-collab-hub.jpg" alt="Open Source & Community Impact Visual" loading="lazy" />
            </div>
          </div>
        </section>

        {/* Social Follow Strip */}
        <section className="container social-strip" aria-label="Follow us">
          <strong>Follow <span data-brand-name>{BRAND.name}</span></strong>
          <div className="social-strip__links">
            <a href="#updates" className="btn btn-outline">GitHub</a>
            <a href="#updates" className="btn btn-outline">X / Twitter</a>
            <a href="#updates" className="btn btn-outline">YouTube</a>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="footer">
        <div className="container">
          <div className="footer-grid">
            <div><h3>What&apos;s new</h3><ul><li><a href="#updates">Release Notes</a></li><li><a href="#platform">AI Studio</a></li><li><a href="#featured">Desktop Suite</a></li><li><a href="#featured">All Products</a></li></ul></div>
            <div><h3>Store &amp; Billing</h3><ul><li><a href="#footer">Account Profile</a></li><li><a href="/releases" onClick={(e) => { e.preventDefault(); navigate('/releases'); }}>Download Center</a></li><li><a href="/support" onClick={(e) => { e.preventDefault(); navigate('/support'); }}>Support</a></li><li><a href="#footer">Order Tracking</a></li></ul></div>
            <div><h3>Education</h3><ul><li><a href="#footer">Student Plans</a></li><li><a href="#footer">Campus Licensing</a></li><li><a href="/docs" onClick={(e) => { e.preventDefault(); navigate('/docs'); }}>Learning Portal</a></li><li><a href="#footer">Free Credits</a></li></ul></div>
            <div><h3>Platform</h3><ul><li><a href="#platform">AI Automation</a></li><li><a href="#platform">Security</a></li><li><a href="#platform">Cloud Platform</a></li><li><a href="#platform">Team Plans</a></li></ul></div>
            <div><h3>Developer &amp; IT</h3><ul><li><a href="/docs" onClick={(e) => { e.preventDefault(); navigate('/docs'); }}>Developer Docs</a></li><li><a href="/docs" onClick={(e) => { e.preventDefault(); navigate('/docs'); }}>API Reference</a></li><li><a href="#featured">Marketplace</a></li><li><a href="#platform">CLI Tools</a></li></ul></div>
            <div><h3>Company</h3><ul><li><a href="#footer">Careers</a></li><li><a href="#footer">About</a></li><li><a href="#updates">Newsroom</a></li><li><a href="#footer">Privacy</a></li></ul></div>
          </div>
          <div className="footer-bottom">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                <circle cx="8" cy="8" r="6.5" /><ellipse cx="8" cy="8" rx="3" ry="6.5" /><path d="M1.8 6h12.4M1.8 10h12.4" />
              </svg>
              <span>English (India) · React Design System</span>
            </div>
            <div className="footer-legal">
              <a href="#footer">Contact</a>
              <a href="#footer">Privacy</a>
              <a href="#footer">Terms of use</a>
              <a href="#footer">Trademarks</a>
              <span>{BRAND.copyright}</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
