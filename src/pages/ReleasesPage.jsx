import { useState } from 'react';
import PortalHeader from '../components/PortalHeader';
import { DownloadArrowIcon } from '../components/Icons';
import { BRAND } from '../brand';

const RELEASES = [
  {
    id: 'sdc-336',
    category: 'SafeDrive Cleaner',
    version: 'v3.3.6',
    date: 'Latest Release · Windows x64',
    title: 'SafeDrive Cleaner v3.3.6 — Native Rust Scan Engine',
    summary:
      'Introduces safedrive_core.dll with parallel jwalk traversal, rayon SHA-256 duplicate verification, SafeCache tiers, and MemoryManager heap trimming (24 MB idle).',
    icon: '/assets/apps/safedrive-icon.png',
    downloadUrl:
      'https://github.com/beatz-maaraz/SafeDriveCleaner/raw/master/Step-by-step%20installer/SafeDriveCleanerSetup-3.3.6.exe',
    downloadName: 'SafeDriveCleanerSetup-3.3.6.exe',
    pageRoute: '/safedrivecleaner',
    tags: ['.NET 10 WPF', 'Rust C-ABI', '3.0 MB Installer'],
  },
  {
    id: 'hz-165',
    category: 'AutomateHZ',
    version: 'AUTO HZ',
    date: 'Latest Release · Gaming Laptops',
    title: 'AutomateHZ — Auto Refresh Rate Switcher',
    summary:
      'Standalone PyInstaller executable monitoring psutil AC/Battery status and switching displays cleanly between 165 Hz+ gaming fluidity and 60 Hz battery saver via Win32 DEVMODEW.',
    icon: '/assets/apps/automatehz-icon.png',
    downloadUrl: 'https://github.com/beatz-maaraz/AutomateHZ/raw/main/dist/autorefresh.exe',
    downloadName: 'autorefresh.exe',
    pageRoute: '/autorefreshrate',
    tags: ['Python 3 + ctypes', 'Dynamic Hz Tray', 'Standalone EXE'],
  },
  {
    id: 'portal-20',
    category: 'Portal & SDK',
    version: 'v2.0',
    date: 'Web Architecture · React + Vite',
    title: `${BRAND.name} React Portal — Clean Routing & Fluent Artwork`,
    summary:
      'Migrated the full app portal into Vite + React 19 with clean History API URLs, gliding sticky header indicators, horizontal carousel tracks, and custom 16:9 product showcase visuals.',
    image: '/assets/web/card-flagship.jpg',
    pageRoute: '/docs',
    tags: ['React 19', 'Vite 6', 'Clean History Routing'],
  },
];

const FILTERS = ['All', 'SafeDrive Cleaner', 'AutomateHZ', 'Portal & SDK'];

export default function ReleasesPage({ navigate }) {
  const [filter, setFilter] = useState('All');

  const visible = RELEASES.filter((r) => filter === 'All' || r.category === filter);

  return (
    <>
      <a href="#releases-main" className="sr-only">Skip to releases and resources</a>
      <PortalHeader navigate={navigate} activeRoute="/releases" />

      <main id="releases-main">
        {/* Hero */}
        <section className="subpage-hero">
          <div className="container subpage-hero__grid">
            <div>
              <span className="badge">Changelogs &amp; Downloads</span>
              <h1 className="hero__title">Releases &amp; Developer Resources</h1>
              <p className="hero__desc">
                Grab verified installers for SafeDrive Cleaner and AutomateHZ, review architecture notes, and access portal setup guides.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <a href="/platform" className="btn btn-primary" onClick={(e) => { e.preventDefault(); navigate('/platform'); }}>
                  Explore Platform
                </a>
                <a href="/donate" className="btn btn-outline" onClick={(e) => { e.preventDefault(); navigate('/donate'); }}>
                  Support Releases
                </a>
              </div>
            </div>

            <div className="subpage-hero__card">
              <img src="/assets/web/card-collab-hub.jpg" alt="Releases and Resources Hub" />
            </div>
          </div>
        </section>

        {/* Release Feed */}
        <section className="container subpage-section">
          <div className="subpage-section__head">
            <h2>Recent Releases &amp; Builds</h2>
            <p>Filter by application to download installers or jump directly to product documentation.</p>
          </div>

          <div className="filter-pills" role="group" aria-label="Filter releases">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={`filter-pill${filter === f ? ' active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="release-list">
            {visible.map((rel) => (
              <article key={rel.id} className="release-card reveal">
                <div className="release-card__top">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    {rel.icon ? (
                      <img src={rel.icon} alt="" className="release-card__icon" />
                    ) : (
                      <img src={rel.image} alt="" className="release-card__icon" />
                    )}
                    <div>
                      <span className="release-date">{rel.date}</span>
                      <h3>{rel.title}</h3>
                    </div>
                  </div>
                  <span className="sdc-version-tag">{rel.version}</span>
                </div>

                <p className="release-summary">{rel.summary}</p>

                <div className="release-card__bottom">
                  <div className="pill-row" style={{ marginTop: 0 }}>
                    {rel.tags.map((t) => (
                      <span key={t} className="tag-pill">{t}</span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    {rel.downloadUrl && (
                      <a href={rel.downloadUrl} download={rel.downloadName} className="btn btn-primary">
                        <DownloadArrowIcon />
                        <span>Download</span>
                      </a>
                    )}
                    <a
                      href={rel.pageRoute}
                      className="btn btn-outline"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(rel.pageRoute);
                      }}
                    >
                      View Details →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Resources Strip */}
        <section className="container subpage-section" style={{ paddingTop: 0 }}>
          <div className="subpage-section__head">
            <h2>Guides &amp; Community Resources</h2>
            <p>Everything needed to customize themes, inspect architecture, or support development.</p>
          </div>

          <div className="compat-grid">
            <div className="compat-card reveal">
              <h3>App Portal Documentation</h3>
              <p>Learn how tokens, live header search, and responsive card grids are structured in React.</p>
              <a
                href="/docs"
                className="btn btn-outline"
                style={{ marginTop: 12 }}
                onClick={(e) => { e.preventDefault(); navigate('/docs'); }}
              >
                Open Docs →
              </a>
            </div>
            <div className="compat-card reveal">
              <h3>Platform &amp; AI Architecture</h3>
              <p>Inspect MCP workflows, CLI tooling commands, and runtime compatibility targets.</p>
              <a
                href="/platform"
                className="btn btn-outline"
                style={{ marginTop: 12 }}
                onClick={(e) => { e.preventDefault(); navigate('/platform'); }}
              >
                View Platform →
              </a>
            </div>
            <div className="compat-card reveal">
              <h3>Transparent Community Funding</h3>
              <p>See how contributions fund hosting mirrors, installer builds, and open templates.</p>
              <a
                href="/donate"
                className="btn btn-outline"
                style={{ marginTop: 12 }}
                onClick={(e) => { e.preventDefault(); navigate('/donate'); }}
              >
                Support Project →
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-bottom" style={{ borderTop: 'none', paddingTop: 0 }}>
            <div>{BRAND.name} Releases &amp; Resources · Verified Builds</div>
            <div className="footer-legal">
              <a href="/" onClick={(e) => { e.preventDefault(); navigate('/'); }}>App Portal</a>
              <a href="/platform" onClick={(e) => { e.preventDefault(); navigate('/platform'); }}>Platform</a>
              <a href="/docs" onClick={(e) => { e.preventDefault(); navigate('/docs'); }}>Docs</a>
              <a href="/donate" onClick={(e) => { e.preventDefault(); navigate('/donate'); }}>Donate</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
