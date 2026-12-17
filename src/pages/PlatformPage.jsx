import { useState } from 'react';
import PortalHeader from '../components/PortalHeader';
import { BRAND } from '../brand';

const MODULES = [
  {
    id: 'cli',
    badge: 'Developer Kit',
    title: 'Desktop & CLI Tools',
    tagline: 'Zero-bloat native utilities built for everyday Windows & cross-platform speed.',
    image: '/assets/web/card-cli-tools.jpg',
    highlights: [
      'Sub-second startup with native Rust & .NET 10 binaries',
      'Clean CLI + tray workflows with structured audit logs',
      'Direct links to SafeDrive Cleaner & AutomateHZ utilities',
    ],
    snippet: `safedrive-cli scan --drive C:\\ --depth 5 --safe-cache\nautorefresh --mode auto --ac-max 165 --dc-min 60`,
  },
  {
    id: 'copilot',
    badge: 'Intelligent Automation',
    title: 'AI Workflow Copilot',
    tagline: 'Orchestrate repeatable maintenance, build checks, and developer tasks automatically.',
    image: '/assets/web/card-ai-copilot.jpg',
    highlights: [
      'Structured JSON & MCP tool schemas for predictable automation',
      'Policy-guarded execution before destructive file operations',
      'Seamless handoff between terminal scripts and desktop UI',
    ],
    snippet: `copilot run --pipeline "disk-hygiene"\n  ├── step 1: inspect %LocalAppData%\\caches\n  └── step 2: generate dry-run cleanup report`,
  },
  {
    id: 'cloud',
    badge: 'Cloud Infrastructure',
    title: 'Limitless Cloud Scale',
    tagline: 'Resilient CDN delivery, installer verification mirrors, and zero-downtime edge routing.',
    image: '/assets/web/card-cloud-scale.jpg',
    highlights: [
      'Global edge distribution for fast installer downloads',
      'SHA-256 release verification manifests per build',
      'Automated health checks and telemetry aggregation',
    ],
    snippet: `release-cdn verify --artifact SafeDriveCleanerSetup-3.3.6.exe\n  status: OK · edge-nodes: 24 online · latency: 18 ms`,
  },
  {
    id: 'collab',
    badge: 'Connected Workspace',
    title: 'Team Collaboration Hub',
    tagline: 'Unified release notes, shared presets, and developer documentation in one portal.',
    image: '/assets/web/card-collab-hub.jpg',
    highlights: [
      'Shared token design system across HTML & React portals',
      'Transparent funding tracker & community release roadmaps',
      'Consistent Windows 11 Fluent ergonomics & keyboard support',
    ],
    snippet: `workspace sync --tokens src/styles/tokens.css\n  synced: 18 design tokens · routes: /, /platform, /releases`,
  },
];

export default function PlatformPage({ navigate }) {
  const [activeId, setActiveId] = useState('cli');
  const active = MODULES.find((m) => m.id === activeId) || MODULES[0];

  return (
    <>
      <a href="#platform-main" className="sr-only">Skip to platform content</a>
      <PortalHeader navigate={navigate} activeRoute="/platform" />

      <main id="platform-main">
        {/* Hero */}
        <section className="subpage-hero">
          <div className="container subpage-hero__grid">
            <div>
              <span className="badge">AI &amp; Platform Architecture</span>
              <h1 className="hero__title">Unified tools, AI automation, and cloud delivery</h1>
              <p className="hero__desc">
                Explore how desktop native engines, MCP-ready workflows, and resilient edge distribution connect across every {BRAND.name} application.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <a href="/releases" className="btn btn-primary" onClick={(e) => { e.preventDefault(); navigate('/releases'); }}>
                  Browse Releases &amp; Resources
                </a>
                <a href="/docs" className="btn btn-outline" onClick={(e) => { e.preventDefault(); navigate('/docs'); }}>
                  Read Developer Docs
                </a>
              </div>
            </div>

            <div className="subpage-hero__card">
              <img src="/assets/web/card-ai-copilot.jpg" alt={`${BRAND.name} Platform Showcase`} />
            </div>
          </div>
        </section>

        {/* Interactive Module Switcher */}
        <section className="container subpage-section">
          <div className="subpage-section__head">
            <h2>Core Platform Pillars</h2>
            <p>Select a pillar below to inspect architecture details and usage patterns.</p>
          </div>

          <div className="filter-pills" role="tablist" aria-label="Platform modules">
            {MODULES.map((m) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={activeId === m.id}
                className={`filter-pill${activeId === m.id ? ' active' : ''}`}
                onClick={() => setActiveId(m.id)}
              >
                {m.title}
              </button>
            ))}
          </div>

          <div className="platform-spotlight">
            <div className="platform-spotlight__media">
              <img src={active.image} alt={active.title} />
            </div>
            <div className="platform-spotlight__body">
              <span className="card__kicker">{active.badge}</span>
              <h3>{active.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>{active.tagline}</p>
              <ul className="spotlight-list">
                {active.highlights.map((item) => (
                  <li key={item}>
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="var(--brand-primary)" strokeWidth="2.2" aria-hidden="true">
                      <path d="M3 8.5l3 3 7-7" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <pre className="docs-code" style={{ marginBlock: 0 }}>{active.snippet}</pre>
            </div>
          </div>
        </section>

        {/* Connected Apps & Compatibility */}
        <section className="container subpage-section" style={{ paddingTop: 0 }}>
          <div className="subpage-section__head">
            <h2>Runtime Compatibility Matrix</h2>
            <p>Verified targets across native desktop utilities and web portal tooling.</p>
          </div>

          <div className="compat-grid">
            <div className="compat-card reveal">
              <h3>Windows 10 / 11 (x64)</h3>
              <p>Full support for SafeDrive Cleaner (.NET 10 WPF + Rust C-ABI) and AutomateHZ tray daemon.</p>
            </div>
            <div className="compat-card reveal">
              <h3>React 19 + Vite 6</h3>
              <p>Zero-hash History API routing, CSS design tokens, and responsive breakpoints down to mobile.</p>
            </div>
            <div className="compat-card reveal">
              <h3>Safe &amp; Transparent</h3>
              <p>Local-first telemetry simulation, read-only scan dry-runs, and zero tracking analytics.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-bottom" style={{ borderTop: 'none', paddingTop: 0 }}>
            <div>{BRAND.name} Platform · Desktop, AI &amp; Cloud Ecosystem</div>
            <div className="footer-legal">
              <a href="/" onClick={(e) => { e.preventDefault(); navigate('/'); }}>App Portal</a>
              <a href="/releases" onClick={(e) => { e.preventDefault(); navigate('/releases'); }}>Releases &amp; Resources</a>
              <a href="/docs" onClick={(e) => { e.preventDefault(); navigate('/docs'); }}>Docs</a>
              <a href="/donate" onClick={(e) => { e.preventDefault(); navigate('/donate'); }}>Donate</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
