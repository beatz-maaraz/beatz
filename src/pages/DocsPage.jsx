import PortalHeader from '../components/PortalHeader';
import { BRAND } from '../brand';

export default function DocsPage({ navigate }) {
  function scrollToSection(e, id) {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <>
      <a href="#docs-main" className="sr-only" onClick={(e) => scrollToSection(e, 'docs-main')}>
        Skip to documentation
      </a>
      <PortalHeader navigate={navigate} activeRoute="/docs" />

      <main id="docs-main" className="container docs-layout">
        <aside className="docs-sidebar" aria-label="Documentation sections">
          <h3>Architecture</h3>
          <ul>
            <li><a href="#overview" onClick={(e) => scrollToSection(e, 'overview')}>1. System Overview</a></li>
            <li><a href="#brand-isolation" onClick={(e) => scrollToSection(e, 'brand-isolation')}>2. Brand Isolation</a></li>
            <li><a href="#routing-deploy" onClick={(e) => scrollToSection(e, 'routing-deploy')}>3. Routing &amp; Vercel SPA</a></li>
            <li><a href="#theming" onClick={(e) => scrollToSection(e, 'theming')}>4. Design &amp; Theme Tokens</a></li>
            <li><a href="#performance" onClick={(e) => scrollToSection(e, 'performance')}>5. Performance &amp; Mobile</a></li>
            <li><a href="#structure" onClick={(e) => scrollToSection(e, 'structure')}>6. Directory Layout</a></li>
          </ul>
        </aside>

        <article className="docs-content">
          <h1>{BRAND.name} Portal — Engineering Documentation</h1>
          <p>
            A zero-router-dependency React 19 + Vite 6 application portal engineered for native Windows utilities
            (<strong>SafeDrive Cleaner</strong> and <strong>AutomateHZ</strong>). The codebase separates neutral layout
            primitives from brand identity, isolates per-product themes at the document root, and enforces
            GPU-composited animations with 44px+ mobile touch targets.
          </p>

          <h2 id="overview">1. System Overview &amp; Local Workflow</h2>
          <p>
            Scripts in <code>package.json</code> invoke <code>node node_modules/vite/bin/vite.js</code> directly so
            CI/CD environments (including Linux containers on Vercel) never fail on <code>.bin/vite</code> execute
            permissions.
          </p>
          <pre className="docs-code">
{`npm install
npm run dev     # Vite dev server on :4174
npm run build   # Production bundle -> dist/`}
          </pre>

          <h2 id="brand-isolation">2. Brand Isolation (<code>src/brand/</code>)</h2>
          <p>
            All brand metadata, lockups, and palette overrides are decoupled from application logic and re-exported
            through a single barrel module (<code>src/brand/index.js</code>):
          </p>
          <ul>
            <li><code>src/brand/brand.js</code> — Single source of truth for <code>BRAND</code> copy, asset URIs, and hex tokens.</li>
            <li><code>src/brand/BrandLogo.jsx</code> — Exports <code>BrandMark</code>, <code>BrandLockup</code>, and <code>BrandFromLockup</code>.</li>
            <li><code>src/brand/brand.css</code> — Brand palette (<code>#0081fb</code>, <code>#0064e0</code>, <code>#00b2ff</code>, <code>#1c2b33</code>) loaded after <code>tokens.css</code>.</li>
            <li><code>src/brand/brand-colors.txt</code> — Human-readable palette specification for design handoff.</li>
          </ul>

          <h2 id="routing-deploy">3. History API Routing &amp; Vercel SPA Rewrites</h2>
          <p>
            Navigation is handled by a lightweight History API state machine in <code>src/App.jsx</code> backed by
            <code>src/config/routes.js</code> (<code>ROUTE_TITLES</code>, <code>ROUTE_FAVICONS</code>, and
            <code>normalizePath</code>). Legacy hash routes (<code>#/route</code>) are transparently upgraded via
            <code>history.replaceState</code>.
          </p>
          <p>
            For direct deep-link loads in production (e.g., <code>/autorefreshrate</code> or <code>/docs</code>),
            <code>vercel.json</code> rewrites all incoming paths to <code>/index.html</code>:
          </p>
          <pre className="docs-code">
{`{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}`}
          </pre>

          <h2 id="theming">4. Token Cascade &amp; Scoped Product Themes</h2>
          <ul>
            <li><strong>Neutral Tokens (<code>src/styles/tokens.css</code>)</strong>: Surfaces, typography, radii, and elevation shadows, with <code>[data-theme="dark"]</code> and <code>[data-theme="editorial"]</code> presets.</li>
            <li><strong>Root-Level Product Overrides</strong>: <code>AutomateHzPage</code> applies <code>gaming-theme</code> to both <code>document.documentElement</code> and <code>document.body</code>, ensuring viewport scrollbars (<code>scrollbar-color</code>, <code>::-webkit-scrollbar*</code>) and <code>color-scheme: dark</code> inherit the crimson/ember palette (<code>#ff3b5c</code> / <code>#ff8a00</code> on <code>#09090b</code>).</li>
          </ul>

          <h2 id="performance">5. Rendering Performance &amp; Mobile Ergonomics</h2>
          <ul>
            <li><strong>Zero Scroll-Thrash Reveals</strong>: <code>App.jsx</code> uses <code>IntersectionObserver</code> (without a redundant scroll listener) and clears stagger <code>transitionDelay</code> post-reveal so hover states stay instantaneous.</li>
            <li><strong>rAF-Throttled Scroll-Spy</strong>: <code>AppHeader.jsx</code> batches section geometry reads inside <code>requestAnimationFrame</code>.</li>
            <li><strong>GPU Compositing</strong>: Hero grid drift (<code>@keyframes gridDrift</code>) and reveal transitions animate <code>transform: translate3d(...)</code> and <code>opacity</code> only, avoiding main-thread repaints.</li>
            <li><strong>Touch Targets</strong>: Interactive controls enforce <code>min-height: 44px</code>, <code>touch-action: manipulation</code>, and <code>min-width: 0</code> grid containment on viewports <code>&le; 640px</code>.</li>
          </ul>

          <h2 id="structure">6. Directory Layout</h2>
          <pre className="docs-code">
{`public/assets/
├── apps/     # Product icons & tray badges (automatehz-*, safedrive-icon.png)
├── brand/    # Beatz brand marks (beatz-icon.png, beatz-brand.png, beatz-from.png)
└── web/      # Portal & showcase card artwork (card-*.jpg)

src/
├── brand/       # Isolated brand config, CSS tokens & logo components
├── config/      # Route titles, favicons & path normalization
├── components/  # PortalHeader, AppHeader, DonateQrDrawer, Icons
├── pages/       # Portal, Platform, Releases, Support, Docs, Donate, Login, Profile, App pages
└── styles/      # tokens.css, layout.css, pages.css`}
          </pre>
        </article>
      </main>
    </>
  );
}
