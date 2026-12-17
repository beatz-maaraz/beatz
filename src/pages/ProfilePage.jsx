import { useState } from 'react';
import PortalHeader from '../components/PortalHeader';
import { BRAND, BrandMark } from '../brand';

export default function ProfilePage({ navigate, user, onLogout }) {
  const [autoUpdates, setAutoUpdates] = useState(true);
  const [releaseAlerts, setReleaseAlerts] = useState(true);

  const displayName = user?.name || BRAND.profileName;
  const emailText = user?.email || 'Manage your portal preferences.';
  const isGoogle = user?.provider === 'Google';
  const providerLabel = isGoogle ? 'Google Account' : 'Email Account';

  return (
    <>
      <a href="#profile-main" className="sr-only">Skip to profile</a>
      <PortalHeader navigate={navigate} activeRoute="/profile" />

      <main id="profile-main" className="profile-page-wrap">
        <div className="container profile-container">
          {/* Profile Header Card */}
          <section className="profile-hero-card">
            <div className="profile-hero-card__left">
              <div className="profile-avatar-ring" aria-hidden="true">
                {displayName.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="profile-name-row">
                  <h1>{displayName}</h1>
                  <span className="profile-status-pill">
                    {isGoogle ? (
                      <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
                        <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3.02h3.88c2.27-2.09 3.54-5.17 3.54-8.89Z" />
                        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3.02c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.11A12 12 0 0 0 12 24Z" />
                        <path fill="#FBBC05" d="M5.28 14.27A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.27V6.62H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.38l4-3.11Z" />
                        <path fill="#EA4335" d="M12 4.78c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.62l4 3.11C6.23 6.89 8.88 4.78 12 4.78Z" />
                      </svg>
                    ) : (
                      <BrandMark size={14} />
                    )}
                    {providerLabel}
                  </span>
                </div>
                <p>{emailText}</p>
              </div>
            </div>
            <div className="profile-hero-card__actions">
              <button
                type="button"
                className="btn profile-signout-btn"
                onClick={onLogout}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                Sign Out
              </button>
            </div>
          </section>

          {/* Account Preferences */}
          <section className="profile-card">
            <h2>Account Preferences</h2>
            <div className="profile-pref-list">
              <label className="profile-pref-row">
                <div>
                  <strong>Release Notifications</strong>
                  <span>Show highlights when new installers ship</span>
                </div>
                <input
                  type="checkbox"
                  className="profile-switch"
                  checked={releaseAlerts}
                  onChange={(e) => setReleaseAlerts(e.target.checked)}
                />
              </label>

              <label className="profile-pref-row">
                <div>
                  <strong>Remember Portal Preferences</strong>
                  <span>Keep selected filters &amp; quick view settings</span>
                </div>
                <input
                  type="checkbox"
                  className="profile-switch"
                  checked={autoUpdates}
                  onChange={(e) => setAutoUpdates(e.target.checked)}
                />
              </label>
            </div>

            <div className="profile-card__footer">
              <a
                href="/support#ask-question"
                className="login-help-link"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/support', 'ask-question');
                }}
              >
                Ask Support a Question →
              </a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
