import { useEffect, useRef, useState } from 'react';
import { BrandLockup } from '../brand';
import { DonateHeartIcon, HamburgerIcon, SearchIcon } from './Icons';

const GLOBAL_SEARCH_INDEX = [
  { title: 'SafeDrive Cleaner v3.3.6', tag: 'App', keywords: 'safedrive cleaner disk rust wpf ntfs cache', route: '/safedrivecleaner' },
  { title: 'AutomateHZ', tag: 'App', keywords: 'automatehz auto refresh rate switcher hz gaming laptop', route: '/autorefreshrate' },
  { title: 'Platform Ecosystem', tag: 'Page', keywords: 'platform ecosystem desktop ai cloud architecture', route: '/platform' },
  { title: 'Releases & Downloads', tag: 'Page', keywords: 'releases downloads installers exe changelog', route: '/releases' },
  { title: 'Support & FAQs', tag: 'Page', keywords: 'support help faq smartscreen troubleshooting', route: '/support' },
  { title: 'Ask a Question', tag: 'Support', keywords: 'ask question direct support form bug report', route: '/support', hash: 'ask-question' },
  { title: 'Documentation', tag: 'Docs', keywords: 'docs guide setup tokens architecture', route: '/docs' },
  { title: 'Donate & Support Project', tag: 'Page', keywords: 'donate qr support project funding', route: '/donate' },
  { title: 'Sign In / Profile', tag: 'Account', keywords: 'login google account profile sign in', route: '/login' },
  { title: 'App Portal Home', tag: 'Portal', keywords: 'home portal apps flagship workspace cli ai cloud collab', route: '/' },
];

export default function PortalHeader({ navigate, searchQuery, onSearchChange, matchCount, activeRoute }) {
  const [appsOpen, setAppsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [localQuery, setLocalQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const dropdownRef = useRef(null);
  const btnRef = useRef(null);
  const searchWrapRef = useRef(null);

  const activeQuery = onSearchChange ? (searchQuery ?? '') : localQuery;
  const setQueryValue = (val) => {
    if (onSearchChange) {
      onSearchChange(val);
    } else {
      setLocalQuery(val);
    }
  };

  const trimmed = activeQuery.trim().toLowerCase();
  const globalMatches = trimmed
    ? GLOBAL_SEARCH_INDEX.filter((item) =>
      `${item.title} ${item.tag} ${item.keywords}`.toLowerCase().includes(trimmed)
    ).slice(0, 6)
    : [];
  const displayedCount = onSearchChange ? matchCount : globalMatches.length;

  useEffect(() => {
    function onDocClick(e) {
      if (
        appsOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target) &&
        btnRef.current &&
        !btnRef.current.contains(e.target)
      ) {
        setAppsOpen(false);
      }
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
    }
    function onKeyDown(e) {
      if (e.key === 'Escape') {
        setAppsOpen(false);
        setMobileOpen(false);
        setSearchFocused(false);
      }
    }
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [appsOpen]);

  const go = (route, hashId) => {
    setAppsOpen(false);
    setMobileOpen(false);
    setSearchFocused(false);
    navigate(route, hashId);
  };

  return (
    <header className="site-header header-animate-in">
      <div className="container site-header__inner">
        <div className="mobile-header-left">
          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <HamburgerIcon />
          </button>
        </div>

        <a
          href="/"
          className="brand-logo"
          onClick={(e) => {
            e.preventDefault();
            go('/');
          }}
        >
          <BrandLockup />
        </a>

        <nav className="primary-nav" aria-label="App directory navigation">
          <button
            ref={btnRef}
            type="button"
            className="nav-dropdown-btn"
            aria-expanded={appsOpen}
            onClick={(e) => {
              e.stopPropagation();
              setAppsOpen((v) => !v);
            }}
          >
            All Apps
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M2.5 4.5L6 8l3.5-3.5" />
            </svg>
          </button>
          <a
            href="/platform"
            style={activeRoute === '/platform' ? { color: 'var(--brand-primary)', fontWeight: 600 } : undefined}
            onClick={(e) => { e.preventDefault(); go('/platform'); }}
          >
            Platform
          </a>
          <a
            href="/releases"
            style={activeRoute === '/releases' ? { color: 'var(--brand-primary)', fontWeight: 600 } : undefined}
            onClick={(e) => { e.preventDefault(); go('/releases'); }}
          >
            Releases &amp; Resources
          </a>
          <a
            href="/support"
            style={activeRoute === '/support' ? { color: 'var(--brand-primary)', fontWeight: 600 } : undefined}
            onClick={(e) => { e.preventDefault(); go('/support'); }}
          >
            Support
          </a>
          <a
            href="/docs"
            style={activeRoute === '/docs' ? { color: 'var(--brand-primary)', fontWeight: 600 } : undefined}
            onClick={(e) => { e.preventDefault(); go('/docs'); }}
          >
            Docs
          </a>
        </nav>

        <div className="search-bar" id="searchBar" ref={searchWrapRef}>
          <div className="search-bar__inner">
            <div className="search-input-wrap">
              <SearchIcon />
              <input
                type="text"
                id="searchInput"
                placeholder="Search apps, pages..."
                aria-label="Search site"
                value={activeQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setQueryValue(e.target.value);
                  setSearchFocused(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && globalMatches.length > 0 && !onSearchChange) {
                    e.preventDefault();
                    const first = globalMatches[0];
                    setQueryValue('');
                    go(first.route, first.hash);
                  }
                }}
              />
              {trimmed !== '' && (
                <span className="search-bar__count" id="searchCount">
                  {displayedCount} result{displayedCount === 1 ? '' : 's'}
                </span>
              )}
              {activeQuery !== '' && (
                <button
                  type="button"
                  className="search-close-x"
                  aria-label="Clear search"
                  onClick={() => setQueryValue('')}
                >
                  ×
                </button>
              )}
            </div>

            {searchFocused && trimmed !== '' && !onSearchChange && (
              <div className="global-search-dropdown" role="listbox" aria-label="Search results">
                {globalMatches.length > 0 ? (
                  globalMatches.map((item) => (
                    <button
                      key={`${item.route}-${item.title}`}
                      type="button"
                      className="global-search-item"
                      onClick={() => {
                        setQueryValue('');
                        go(item.route, item.hash);
                      }}
                    >
                      <span className="global-search-item__title">{item.title}</span>
                      <span className="global-search-item__tag">{item.tag}</span>
                    </button>
                  ))
                ) : (
                  <div className="global-search-empty">No matching apps or pages found.</div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="header-utils">
          <a
            href="/donate"
            className="btn btn-primary donate-btn"
            onClick={(e) => { e.preventDefault(); go('/donate'); }}
          >
            <DonateHeartIcon />
            <span>Donate</span>
          </a>
          <button
            type="button"
            className="avatar-btn"
            aria-label="Profile"
            onClick={() => {
              let loggedIn = false;
              try {
                loggedIn = Boolean(localStorage.getItem('yb_auth_user'));
              } catch { }
              go(loggedIn ? '/profile' : '/login');
            }}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </button>
        </div>
      </div>

      <div ref={dropdownRef} className={`mega-menu${appsOpen ? ' open' : ''}`} aria-hidden={!appsOpen}>
        <div className="container mega-menu__grid">
          <div>
            <h4>Core Apps</h4>
            <ul>
              <li><a href="/safedrivecleaner" onClick={(e) => { e.preventDefault(); go('/safedrivecleaner'); }}>SafeDrive Cleaner</a></li>
              <li><a href="/autorefreshrate" onClick={(e) => { e.preventDefault(); go('/autorefreshrate'); }}>AutomateHZ (Refresh Switcher)</a></li>
              <li><a href="#featured" onClick={(e) => { e.preventDefault(); go('/', 'featured'); }}>FigCraft Studio</a></li>
              <li><a href="#featured" onClick={(e) => { e.preventDefault(); go('/', 'featured'); }}>Cloud Sync</a></li>
            </ul>
          </div>
          <div>
            <h4>AI &amp; Platform</h4>
            <ul>
              <li><a href="/platform" onClick={(e) => { e.preventDefault(); go('/platform'); }}>AI Workflow Copilot</a></li>
              <li><a href="/platform" onClick={(e) => { e.preventDefault(); go('/platform'); }}>Automation Hub</a></li>
              <li><a href="/platform" onClick={(e) => { e.preventDefault(); go('/platform'); }}>MCP Server Guide</a></li>
              <li><a href="/platform" onClick={(e) => { e.preventDefault(); go('/platform'); }}>Developer SDK</a></li>
            </ul>
          </div>
          <div>
            <h4>Releases &amp; Resources</h4>
            <ul>
              <li><a href="/releases" onClick={(e) => { e.preventDefault(); go('/releases'); }}>Latest Releases</a></li>
              <li><a href="/support" onClick={(e) => { e.preventDefault(); go('/support'); }}>Support &amp; FAQs</a></li>
              <li><a href="/docs" onClick={(e) => { e.preventDefault(); go('/docs'); }}>Documentation</a></li>
              <li><a href="/donate" onClick={(e) => { e.preventDefault(); go('/donate'); }}><strong>Support &amp; Donate →</strong></a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className={`mobile-nav${mobileOpen ? ' open' : ''}`} aria-hidden={!mobileOpen}>
        <nav className="container" aria-label="Mobile menu">
          <a href="/safedrivecleaner" onClick={(e) => { e.preventDefault(); go('/safedrivecleaner'); }}>SafeDrive Cleaner</a>
          <a href="/autorefreshrate" onClick={(e) => { e.preventDefault(); go('/autorefreshrate'); }}>AutomateHZ</a>
          <a href="/platform" onClick={(e) => { e.preventDefault(); go('/platform'); }}>Platform</a>
          <a href="/releases" onClick={(e) => { e.preventDefault(); go('/releases'); }}>Releases &amp; Resources</a>
          <a href="/support" onClick={(e) => { e.preventDefault(); go('/support'); }}>Support</a>
          <a href="/docs" onClick={(e) => { e.preventDefault(); go('/docs'); }}>Docs</a>
        </nav>
      </div>
    </header>
  );
}
