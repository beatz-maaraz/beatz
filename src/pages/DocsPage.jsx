import PortalHeader from '../components/PortalHeader';

export default function DocsPage({ navigate }) {
  function scrollToSection(e, id) {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <>
      <a href="#docs-main" className="sr-only" onClick={(e) => scrollToSection(e, 'docs-main')}>Skip to documentation</a>
      <PortalHeader navigate={navigate} activeRoute="/docs" />

      <main id="docs-main" className="container docs-layout">
        <aside className="docs-sidebar" aria-label="Documentation sections">
          <h3>Documentation</h3>
          <ul>
            <li><a href="#quick-start" onClick={(e) => scrollToSection(e, 'quick-start')}>Quick Start</a></li>
            <li><a href="#listing-apps" onClick={(e) => scrollToSection(e, 'listing-apps')}>Listing Multiple Apps</a></li>
            <li><a href="#theme-tokens" onClick={(e) => scrollToSection(e, 'theme-tokens')}>Theme &amp; Tokens</a></li>
            <li><a href="#search-mobile" onClick={(e) => scrollToSection(e, 'search-mobile')}>Search &amp; Mobile Nav</a></li>
            <li><a href="#files" onClick={(e) => scrollToSection(e, 'files')}>Project Structure</a></li>
          </ul>
        </aside>

        <article className="docs-content">
          <h1>App Portal Documentation (React)</h1>
          <p>
            This modular React + Vite application is built from the reverse-engineered structure of <code>microsoft.com/en-in</code>,
            with dedicated product pages for <strong>SafeDrive Cleaner</strong> and <strong>AutomateHZ</strong>.
          </p>

          <h2 id="quick-start">1. Quick Start</h2>
          <p>Install dependencies and start the Vite development server:</p>
          <pre className="docs-code">npm install &amp;&amp; npm run dev</pre>

          <h2 id="listing-apps">2. Listing Multiple Apps</h2>
          <p>
            Add entries to <code>FEATURED_CARDS</code> or <code>PLATFORM_CARDS</code> in <code>src/pages/PortalPage.jsx</code>.
            Every card automatically participates in live header search filtering.
          </p>

          <h2 id="theme-tokens">3. Theme &amp; Tokens</h2>
          <p>
            All global design tokens (colors, typography, rounded radii, shadows) live in <code>src/styles/tokens.css</code>.
            Individual product pages like <code>AutomateHzPage.jsx</code> can override tokens cleanly via scoped classes.
          </p>

          <h2 id="search-mobile">4. Search &amp; Mobile Navigation</h2>
          <ul>
            <li><strong>Live Search</strong>: The permanently open header search bar filters portal cards in real time.</li>
            <li><strong>Dedicated App Headers</strong>: Both app views use sticky frosted-glass headers with scroll-spy highlights.</li>
            <li><strong>Mobile View</strong>: Responsive grids, 2-column language stacks, and slide-down mobile drawers.</li>
          </ul>

          <h2 id="files">5. Project Structure</h2>
          <ul>
            <li><code>src/App.jsx</code> — History API router for Portal, SafeDrive Cleaner, AutomateHZ, Donate, and Docs</li>
            <li><code>src/components/</code> — <code>PortalHeader</code>, <code>AppHeader</code>, <code>DonateQrDrawer</code>, <code>Icons</code></li>
            <li><code>src/pages/</code> — <code>PortalPage</code>, <code>SafeDriveCleanerPage</code>, <code>AutomateHzPage</code>, <code>DonatePage</code>, <code>DocsPage</code></li>
            <li><code>src/styles/</code> — <code>tokens.css</code>, <code>layout.css</code>, <code>pages.css</code></li>
          </ul>
        </article>
      </main>
    </>
  );
}
