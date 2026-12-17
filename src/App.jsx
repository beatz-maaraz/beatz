import { useEffect, useState, useCallback } from 'react';
import PortalPage from './pages/PortalPage';
import SafeDriveCleanerPage from './pages/SafeDriveCleanerPage';
import AutomateHzPage from './pages/AutomateHzPage';
import PlatformPage from './pages/PlatformPage';
import ReleasesPage from './pages/ReleasesPage';
import SupportPage from './pages/SupportPage';
import DonatePage from './pages/DonatePage';
import DocsPage from './pages/DocsPage';
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/ProfilePage';
import DonateQrDrawer from './components/DonateQrDrawer';
import { ROUTE_TITLES, ROUTE_FAVICONS, normalizePath } from './config/routes';

function parseRoute() {
  const hash = window.location.hash;
  if (hash && hash.startsWith('#/')) {
    const fromHash = normalizePath(hash.slice(1));
    window.history.replaceState({}, '', fromHash);
    return fromHash;
  }
  return normalizePath(window.location.pathname);
}

export default function App() {
  const [route, setRoute] = useState(parseRoute);
  const [authUser, setAuthUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('yb_auth_user') || 'null');
    } catch {
      return null;
    }
  });

  const navigate = useCallback((target, sectionId) => {
    const normalized = normalizePath(target.startsWith('/') ? target : `/${target}`);
    const current = normalizePath(window.location.pathname);

    if (current !== normalized) {
      window.history.pushState({}, '', normalized);
      setRoute(normalized);
      if (sectionId) {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        window.scrollTo(0, 0);
      }
    } else if (sectionId) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    function onPopState() {
      setRoute(normalizePath(window.location.pathname));
      window.scrollTo(0, 0);
    }
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[route] || ROUTE_TITLES['/'];
    let link = document.querySelector("link[rel='icon']");
    if (ROUTE_FAVICONS[route]) {
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        link.type = 'image/png';
        document.head.appendChild(link);
      }
      link.href = ROUTE_FAVICONS[route];
    } else if (link) {
      link.remove();
    }
  }, [route]);

  // Scroll Reveal Animations mirroring scripts/app.js
  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll('.reveal, .card, .feature-banner, .quick-link')
    );

    const revealInViewport = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh + 120) {
          el.classList.add('is-visible');
        }
      });
    };

    if ('IntersectionObserver' in window) {
      document.documentElement.classList.add('js-reveal');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: '120px 0px' }
      );
      targets.forEach((el, idx) => {
        el.classList.add('reveal');
        el.style.transitionDelay = `${(idx % 4) * 50}ms`;
        observer.observe(el);
      });
      window.addEventListener('scroll', revealInViewport, { passive: true });
      revealInViewport();
      return () => {
        observer.disconnect();
        window.removeEventListener('scroll', revealInViewport);
      };
    } else {
      targets.forEach((el) => el.classList.add('is-visible'));
    }
  }, [route]);

  const handleLogin = useCallback(
    (user) => {
      try {
        localStorage.setItem('yb_auth_user', JSON.stringify(user));
      } catch {}
      setAuthUser(user);
      window.dispatchEvent(new Event('yb-auth-change'));
      navigate('/profile');
    },
    [navigate]
  );

  const handleLogout = useCallback(() => {
    try {
      localStorage.removeItem('yb_auth_user');
    } catch {}
    setAuthUser(null);
    window.dispatchEvent(new Event('yb-auth-change'));
    navigate('/login');
  }, [navigate]);

  let content = null;
  if (route === '/safedrivecleaner') {
    content = <SafeDriveCleanerPage navigate={navigate} />;
  } else if (route === '/autorefreshrate') {
    content = <AutomateHzPage navigate={navigate} />;
  } else if (route === '/platform') {
    content = <PlatformPage navigate={navigate} />;
  } else if (route === '/releases') {
    content = <ReleasesPage navigate={navigate} />;
  } else if (route === '/support') {
    content = <SupportPage navigate={navigate} />;
  } else if (route === '/donate') {
    content = <DonatePage navigate={navigate} />;
  } else if (route === '/docs') {
    content = <DocsPage navigate={navigate} />;
  } else if (route === '/login') {
    content = authUser ? (
      <ProfilePage navigate={navigate} user={authUser} onLogout={handleLogout} />
    ) : (
      <LoginPage navigate={navigate} onLogin={handleLogin} />
    );
  } else if (route === '/profile') {
    content = authUser ? (
      <ProfilePage navigate={navigate} user={authUser} onLogout={handleLogout} />
    ) : (
      <LoginPage navigate={navigate} onLogin={handleLogin} />
    );
  } else {
    content = <PortalPage navigate={navigate} />;
  }

  return (
    <>
      {content}
      <DonateQrDrawer navigate={navigate} />
    </>
  );
}
