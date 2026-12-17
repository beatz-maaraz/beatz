import { useState } from 'react';
import PortalHeader from '../components/PortalHeader';
import { BRAND } from '../brand';

const FAQS = [
  {
    id: 'sdc-safe',
    topic: 'SafeDrive Cleaner',
    q: 'Is SafeDrive Cleaner safe for C:\\Windows and System32?',
    a: 'Yes. Critical OS folders (Windows, System32, WinSxS) are permanently excluded, Recycle-First is on by default, and ConfirmationDialog lets you review every item before deletion.',
  },
  {
    id: 'smartscreen',
    topic: 'Setup',
    q: 'Windows SmartScreen says "Windows protected your PC" — is it safe?',
    a: 'New standalone builds can trigger SmartScreen before reputation builds. Click "More info" then "Run anyway" on SafeDriveCleanerSetup-3.3.6.exe or autorefresh.exe.',
  },
  {
    id: 'sdc-ram',
    topic: 'SafeDrive Cleaner',
    q: 'How does SafeDrive Cleaner stay around 24 MB RAM?',
    a: 'Minimizing to the Windows tray triggers MemoryManager heap compaction and SetProcessWorkingSetSizeEx working-set trimming automatically.',
  },
  {
    id: 'hz-switch',
    topic: 'AutomateHZ',
    q: 'My laptop refresh rate did not switch on battery — what should I check?',
    a: 'Right-click the AutomateHZ tray icon and confirm "Auto Mode" is selected, and verify your display supports both your max Hz (e.g. 165 Hz) and 60 Hz in Windows Display Settings.',
  },
  {
    id: 'hz-startup',
    topic: 'AutomateHZ',
    q: 'How do I run AutomateHZ automatically on Windows startup?',
    a: 'Right-click the AutomateHZ tray icon and enable "Run on Startup". It adds a clean user entry with no admin prompt required.',
  },
  {
    id: 'privacy',
    topic: 'Setup',
    q: 'Do these apps collect data or require sign-in?',
    a: 'No. Both SafeDrive Cleaner and AutomateHZ run 100% locally offline with zero ads, zero telemetry, and no account needed.',
  },
];

const TOPICS = ['All', 'SafeDrive Cleaner', 'AutomateHZ', 'Setup'];
const QUESTION_TYPES = ['Setup Help', 'Bug Report', 'Feature Idea', 'General'];

export default function SupportPage({ navigate }) {
  const [topic, setTopic] = useState('All');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState('sdc-safe');

  // Dedicated "Ask a Question" state
  const [quickDirectOpen, setQuickDirectOpen] = useState(false);
  const [appChoice, setAppChoice] = useState('SafeDrive Cleaner');
  const [qType, setQType] = useState('Setup Help');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const q = query.trim().toLowerCase();
  const visible = FAQS.filter((item) => {
    const matchTopic = topic === 'All' || item.topic === topic;
    const matchText = !q || `${item.q} ${item.a} ${item.topic}`.toLowerCase().includes(q);
    return matchTopic && matchText;
  });

  function handleSend(e) {
    e.preventDefault();
    setSent(true);
  }

  function scrollToAsk(e) {
    e.preventDefault();
    document.getElementById('ask-question')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <>
      <a href="#support-main" className="sr-only">Skip to support</a>
      <PortalHeader navigate={navigate} activeRoute="/support" />

      <main id="support-main">
        {/* 1. Support Hero */}
        <section className="support-simple-hero">
          <div className="container support-simple-hero__inner">
            <span className="badge">Support</span>
            <h1>How can we help?</h1>
            <p>Search quick answers below or jump straight to Ask a Question for direct help.</p>

            <div className="search-input-wrap support-simple-search">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <circle cx="7" cy="7" r="4.5" /><path d="M10.5 10.5L14 14" />
              </svg>
              <input
                type="text"
                placeholder="Search questions (e.g. SmartScreen, 165Hz, RAM)..."
                aria-label="Search support questions"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {query && (
                <button
                  type="button"
                  className="search-close-x"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                >
                  ×
                </button>
              )}
            </div>
          </div>
        </section>

        {/* 2. Upgraded Quick Support Cards + FAQ Section */}
        <section className="container support-simple-body">
          <div className="support-quick-row">
            <a href="/releases" className="support-quick-card" onClick={(e) => { e.preventDefault(); navigate('/releases'); }}>
              <span className="support-quick-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16" />
                </svg>
              </span>
              <div className="support-quick-copy">
                <strong>Downloads &amp; Releases</strong>
                <span>Get the latest Windows installers</span>
              </div>
            </a>

            <a href="/docs" className="support-quick-card" onClick={(e) => { e.preventDefault(); navigate('/docs'); }}>
              <span className="support-quick-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
                </svg>
              </span>
              <div className="support-quick-copy">
                <strong>Documentation</strong>
                <span>Setup guides &amp; project structure</span>
              </div>
            </a>

            <button
              type="button"
              className={`support-quick-card support-quick-card--direct${quickDirectOpen ? ' is-open' : ''}`}
              aria-expanded={quickDirectOpen}
              onClick={() => setQuickDirectOpen((prev) => !prev)}
            >
              <span className="support-quick-icon support-quick-icon--accent" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </span>
              <div className="support-quick-copy">
                <strong>Direct Support <em className="support-instant-pill">Instant</em></strong>
                <span>{quickDirectOpen ? 'Close quick panel' : 'Open quick help right here'}</span>
              </div>
            </button>
          </div>

          {quickDirectOpen && (
            <div className="support-direct-drawer" role="region" aria-label="Direct Support Quick Panel">
              <div className="support-direct-drawer__top">
                <div>
                  <strong>Direct Connect</strong>
                  <span>Pick your app for instant troubleshooting or jump to the full form.</span>
                </div>
                <a href="#ask-question" className="btn btn-secondary btn-sm" onClick={scrollToAsk}>
                  Full Form ↓
                </a>
              </div>
              <div className="support-direct-drawer__actions">
                <button
                  type="button"
                  className="filter-pill active"
                  onClick={() => { setAppChoice('SafeDrive Cleaner'); setQType('Setup Help'); scrollToAsk({ preventDefault: () => { } }); }}
                >
                  SafeDrive Cleaner Help
                </button>
                <button
                  type="button"
                  className="filter-pill"
                  onClick={() => { setAppChoice('AutomateHZ'); setQType('Setup Help'); scrollToAsk({ preventDefault: () => { } }); }}
                >
                  AutomateHZ Help
                </button>
                <button
                  type="button"
                  className="filter-pill"
                  onClick={() => { setQType('Bug Report'); scrollToAsk({ preventDefault: () => { } }); }}
                >
                  Report a Bug
                </button>
              </div>
            </div>
          )}

          <div className="support-faq-section">
            <div className="support-section-label">
              <h2>Frequently Asked Questions</h2>
              <div className="filter-pills" style={{ marginBottom: 0 }} role="group" aria-label="Topic filters">
                {TOPICS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`filter-pill${topic === t ? ' active' : ''}`}
                    onClick={() => setTopic(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="support-faq-list">
              {visible.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className={`faq-accordion-item${isOpen ? ' open' : ''}`}>
                    <button
                      type="button"
                      className="faq-accordion-btn"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                    >
                      <div>
                        <span className="faq-topic-tag">{item.topic}</span>
                        <span className="faq-q-text">{item.q}</span>
                      </div>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                        <path d="M4 6l4 4 4-4" />
                      </svg>
                    </button>
                    {isOpen && <div className="faq-accordion-ans">{item.a}</div>}
                  </div>
                );
              })}
              {visible.length === 0 && (
                <p style={{ textAlign: 'center', color: 'var(--text-muted)', paddingBlock: 20 }}>
                  No matching FAQs found — ask your question directly below.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* 3. Dedicated & Separated "Ask a Question" Section */}
        <section id="ask-question" className="support-ask-section">
          <div className="container support-ask-wrap">
            <div className="support-ask-header">
              <span className="badge">Ask a Question</span>
              <h2>Still need help? Ask us directly</h2>
              <p>
                Choose your app and topic below. Everything stays separate from the FAQ list so you can reach out cleanly anytime.
              </p>
            </div>

            <form className="support-pretty-card" onSubmit={handleSend}>
              <div className="support-pretty-card__head">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span className="support-quick-icon support-quick-icon--accent" aria-hidden="true" style={{ marginBottom: 0 }}>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                  </span>
                  <div>
                    <h3 style={{ fontSize: '1.08rem', margin: 0 }}>Ask a Question</h3>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Setup help, bug report, or feature idea</span>
                  </div>
                </div>
                <span className="currency-pill">{appChoice}</span>
              </div>

              {!sent ? (
                <>
                  <div className="support-ask-row">
                    <div>
                      <span className="support-field-label">Application</span>
                      <div className="support-app-pills" role="group" aria-label="Select application">
                        {['SafeDrive Cleaner', 'AutomateHZ', BRAND.portalName].map((app) => (
                          <button
                            key={app}
                            type="button"
                            className={`filter-pill${appChoice === app ? ' active' : ''}`}
                            style={{ padding: '6px 13px', fontSize: '0.8rem' }}
                            onClick={() => setAppChoice(app)}
                          >
                            {app}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="support-field-label">Topic</span>
                      <div className="support-app-pills" role="group" aria-label="Select question type">
                        {QUESTION_TYPES.map((t) => (
                          <button
                            key={t}
                            type="button"
                            className={`filter-pill${qType === t ? ' active' : ''}`}
                            style={{ padding: '6px 13px', fontSize: '0.8rem' }}
                            onClick={() => setQType(t)}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <label className="donate-field">
                    Your Email (Optional)
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                    />
                  </label>

                  <label className="donate-field">
                    Your Question
                    <textarea
                      className="support-textarea"
                      rows="4"
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={`Ask anything about ${appChoice} (${qType})...`}
                    />
                  </label>

                  <div className="support-pretty-card__footer">
                    <span className="support-offline-note">
                      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                        <circle cx="8" cy="8" r="6.5" /><path d="M5.5 8.2l1.8 1.8 3.5-3.8" />
                      </svg>
                      Local-first · No account required
                    </span>
                    <button type="submit" className="btn btn-primary donate-submit-btn" style={{ padding: '11px 24px', fontSize: '0.9rem' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                      </svg>
                      <span>Submit Question</span>
                    </button>
                  </div>
                </>
              ) : (
                <div className="support-sent-box" role="status">
                  <span className="support-sent-badge" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  <div style={{ flex: 1 }}>
                    <strong style={{ display: 'block', fontSize: '0.96rem' }}>
                      Question received for {appChoice} ({qType})!
                    </strong>
                    <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      {email ? `We can follow up at ${email}.` : 'Thank you for reaching out—we will review it shortly.'}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline"
                    style={{ padding: '7px 14px', fontSize: '0.82rem', borderRadius: 'var(--radius-pill)' }}
                    onClick={() => { setSent(false); setMessage(''); }}
                  >
                    Ask another
                  </button>
                </div>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-bottom" style={{ borderTop: 'none', paddingTop: 0 }}>
            <div>{BRAND.name} Support</div>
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
