import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { DonateHeartIcon, HamburgerIcon } from './Icons';

export default function AppHeader({
  title,
  iconSrc,
  badgeText,
  badgeType = 'version',
  links,
  navigate,
  homeRoute,
  headerClassName = '',
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState(links[0]?.id || '');
  const [isScrolled, setIsScrolled] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  const navRef = useRef(null);
  const linkRefs = useRef({});
  const lockUntilRef = useRef(0);

  const updateIndicator = useCallback((id) => {
    const navEl = navRef.current;
    const activeEl = linkRefs.current[id];
    if (!navEl || !activeEl) return;
    setIndicator({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      ready: true,
    });
  }, []);

  useLayoutEffect(() => {
    updateIndicator(activeId);
  }, [activeId, links, updateIndicator]);

  useEffect(() => {
    const onResize = () => updateIndicator(activeId);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [activeId, updateIndicator]);

  useEffect(() => {
    let rafId = 0;

    function updateOnScroll() {
      rafId = 0;
      setIsScrolled(window.scrollY > 12);
      if (Date.now() < lockUntilRef.current) return;

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (atBottom && links.length > 0) {
        setActiveId(links[links.length - 1].id);
        return;
      }

      let current = links[0]?.id || '';
      links.forEach((l) => {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top <= 140) {
          current = l.id;
        }
      });
      setActiveId(current);
    }

    function onScroll() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateOnScroll);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    updateOnScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [links]);

  const scrollToSection = (id) => {
    setMobileOpen(false);
    lockUntilRef.current = Date.now() + 700;
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`site-header app-sticky-header header-animate-in ${headerClassName}${isScrolled ? ' is-scrolled' : ''}`}>
      <div className="container site-header__inner">
        <div className="mobile-header-left">
          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            aria-label="Toggle app menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <HamburgerIcon />
          </button>
        </div>

        <a
          href={homeRoute}
          className="brand-logo"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <img
            src={iconSrc}
            alt={`${title} icon`}
            width="30"
            height="30"
            style={{
              borderRadius: '7px',
              objectFit: 'cover',
              boxShadow: badgeType === 'gaming' ? '0 0 12px rgba(255,59,92,0.35)' : undefined,
            }}
          />
          <span>{title}</span>
          {badgeType === 'gaming' ? (
            <span className="gaming-live-tag">
              <i />
              {badgeText}
            </span>
          ) : (
            <span className="sdc-version-tag">{badgeText}</span>
          )}
        </a>

        <nav ref={navRef} className="primary-nav app-pill-nav" aria-label={`${title} sections`}>
          <span
            className="app-pill-indicator"
            aria-hidden="true"
            style={{
              width: `${indicator.width}px`,
              transform: `translate3d(${indicator.left}px, 0, 0)`,
              opacity: indicator.ready ? 1 : 0,
            }}
          />
          {links.map((l) => (
            <a
              key={l.id}
              ref={(el) => {
                if (el) linkRefs.current[l.id] = el;
              }}
              href={`#${l.id}`}
              className={activeId === l.id ? 'is-active' : ''}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(l.id);
              }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="header-utils">
          <a
            href="/"
            className="btn btn-outline app-back-btn"
            style={{ padding: '6px 12px', fontSize: '0.82rem', borderRadius: 'var(--radius-pill)' }}
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
          >
            ← All Apps
          </a>
          <a
            href="/donate"
            className="btn btn-primary donate-btn"
            onClick={(e) => {
              e.preventDefault();
              navigate('/donate');
            }}
          >
            <DonateHeartIcon />
            <span>Donate</span>
          </a>
        </div>
      </div>

      <div className={`mobile-nav${mobileOpen ? ' open' : ''}`} aria-hidden={!mobileOpen}>
        <nav className="container" aria-label={`${title} mobile menu`}>
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(l.id);
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              navigate('/');
            }}
          >
            ← All Apps
          </a>
        </nav>
      </div>
    </header>
  );
}
