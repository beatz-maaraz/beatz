import { useEffect, useState } from 'react';
import AppHeader from '../components/AppHeader';
import { DownloadArrowIcon } from '../components/Icons';

const EXE_URL = 'https://github.com/beatz-maaraz/AutomateHZ/raw/main/dist/autorefresh.exe';

const NAV_LINKS = [
  { id: 'power-profiles', label: 'Power Profiles' },
  { id: 'simulator', label: 'Telemetry' },
  { id: 'installation', label: 'Installation' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'tech-stack', label: 'Tech Stack' },
];

export default function AutomateHzPage({ navigate }) {
  const [onBattery, setOnBattery] = useState(false);
  const [downloadStarted, setDownloadStarted] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add('gaming-theme');
    document.body.classList.add('gaming-theme');
    return () => {
      document.documentElement.classList.remove('gaming-theme');
      document.body.classList.remove('gaming-theme');
    };
  }, []);

  const togglePower = () => setOnBattery((v) => !v);

  function scrollToSection(e, id) {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="gaming-theme">
      <a href="#arr-main" className="sr-only">Skip to main content</a>

      <AppHeader
        title="AutomateHZ"
        iconSrc="/assets/apps/automatehz-icon.png"
        badgeText="AUTO HZ"
        badgeType="gaming"
        headerClassName="gaming-header"
        links={NAV_LINKS}
        navigate={navigate}
        homeRoute="/autorefreshrate"
      />

      <main id="arr-main">
        {/* Gaming Laptop Hero */}
        <section className="gaming-hero">
          <div className="container gaming-hero__grid">
            <div>
              <div className="gaming-chip">
                <img src="/assets/apps/automatehz-icon.png" alt="" width="24" height="24" style={{ borderRadius: 6 }} />
                <span>AutomateHZ · Gaming Laptop Tray Utility (Windows)</span>
              </div>

              <h1>Precision refresh rate switching for AC &amp; battery</h1>
              <p>
                Automatically switch your gaming laptop display between your maximum supported refresh rate on AC power
                and minimum power-saving Hz on battery—complete with a dynamic live-Hz system tray icon.
              </p>

              <div className="gaming-cta-row">
                <a
                  href={EXE_URL}
                  download="autorefresh.exe"
                  className="btn-gaming-download"
                  id="downloadBtn"
                  onClick={() => setDownloadStarted(true)}
                >
                  <DownloadArrowIcon />
                  Download Now
                </a>
                <a
                  href="#installation"
                  className="btn btn-outline"
                  onClick={(e) => scrollToSection(e, 'installation')}
                >
                  Installation Guide
                </a>
              </div>

              <div className="gaming-meta">
                <span>Installer: <code>autorefresh.exe</code> (Standalone Windows App)</span>
                <span>·</span>
                <span>Auto Max/Min Hz · Dynamic Tray Utility</span>
              </div>

              <div className={`gaming-notice${downloadStarted ? ' visible' : ''}`} id="downloadNotice" role="status">
                Starting download: <strong>autorefresh.exe</strong> — Follow the 3-step setup guide below to start switching refresh rates automatically.
              </div>
            </div>

            <div className="laptop-chassis" aria-label="Gaming laptop live refresh rate preview">
              <div className="laptop-screen">
                <div className="screen-hud-top">
                  <span>Built-in Gaming Panel · 2560×1600</span>
                  <span className="hud-status-pill" id="hudPowerBadge">
                    {onBattery ? 'ON BATTERY' : 'AC PLUGGED IN'}
                  </span>
                </div>

                <div className="hud-hz-stage">
                  <div>
                    <div className="hz-big" id="heroHzReadout">{onBattery ? '60 Hz' : '165 Hz'}</div>
                    <div className="hz-sub" id="heroFrameTime">
                      {onBattery ? 'Frame Pacing: 16.67 ms · Battery Saver' : 'Frame Pacing: 6.06 ms · Max Fluidity'}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary"
                    id="heroTogglePowerBtn"
                    onClick={togglePower}
                  >
                    {onBattery ? 'Simulate Plug In' : 'Simulate Unplug'}
                  </button>
                </div>

                <div className={`hz-bars${onBattery ? ' battery-pace' : ''}`} id="heroHzBars" aria-hidden="true">
                  <span /><span /><span /><span /><span />
                  <span /><span /><span /><span /><span />
                </div>

                <div className="hud-stats">
                  <div className="hud-stat">
                    <strong>psutil Power</strong>
                    <span>AC / Battery auto-detect</span>
                  </div>
                  <div className="hud-stat">
                    <strong>Dynamic Tray</strong>
                    <span>Live Hz icon + glow pill</span>
                  </div>
                  <div className="hud-stat">
                    <strong>Win32 DEVMODEW</strong>
                    <span>Direct user32 switching</span>
                  </div>
                </div>
              </div>
              <div className="laptop-base" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* 1. Gaming Power Profiles */}
        <section className="container gaming-section" id="power-profiles">
          <div className="gaming-section__header">
            <div className="section-kicker">Power-Aware Display Engine</div>
            <h2>Built for High-Refresh Gaming Laptops</h2>
            <p>
              High-refresh panels drain laptop batteries quickly when left at 165 Hz–240 Hz unplugged. Auto Refresh Rate Switcher adapts automatically without changing resolution or color profiles.
            </p>
          </div>

          <div className="g-3col">
            <article className="g-card reveal">
              <div className="g-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8Z" />
                </svg>
              </div>
              <h3>AC / Battery Auto-Detection</h3>
              <p>
                Monitors <code>psutil.sensors_battery().power_plugged</code> and automatically picks <code>max(supported)</code> on AC power or <code>min(supported)</code> on battery.
              </p>
              <div className="g-pill-row">
                <span className="g-pill g-pill--ember">Auto Mode</span>
                <span className="g-pill">Desktop Fallback</span>
              </div>
            </article>

            <article className="g-card reveal">
              <div className="g-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="2" y="4" width="20" height="13" rx="2" /><path d="M8 21h8M12 17v4" />
                </svg>
              </div>
              <h3>Dynamic Live-Hz Tray Icon</h3>
              <p>
                Renders a supersampled <code>128×128 → 64×64</code> Pillow tray badge displaying your exact active Hz and a glowing status bar, plus toast notifications.
              </p>
              <div className="g-pill-row">
                <span className="g-pill">Live Hz Badge</span>
                <span className="g-pill g-pill--ember">Force Max / Min</span>
              </div>
            </article>

            <article className="g-card reveal">
              <div className="g-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
                </svg>
              </div>
              <h3>Win32 Startup &amp; Registry</h3>
              <p>
                Supports native Windows sign-in launch via <code>winreg</code> (<code>HKCU\...\CurrentVersion\Run</code>) so your refresh rules run silently from boot.
              </p>
              <div className="g-pill-row">
                <span className="g-pill">Run on Startup</span>
                <span className="g-pill">Tray Override</span>
              </div>
            </article>
          </div>
        </section>

        {/* 2. Live Power & Refresh Telemetry */}
        <section className="container gaming-section" id="simulator">
          <div className="telemetry-panel reveal">
            <div>
              <div className="section-kicker">Interactive Telemetry</div>
              <h2 style={{ fontSize: 'clamp(1.45rem,2.6vw,1.95rem)', marginBottom: 10 }}>
                AC Performance vs. Battery Endurance
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 22 }}>
                Switch power state below to observe how refresh rate scaling cuts display controller draw and boosts unplugged laptop endurance.
              </p>
              <button type="button" className="btn btn-primary" id="simSwitchBtn" onClick={togglePower}>
                {onBattery ? 'Switch to AC Power (165 Hz)' : 'Switch to Battery Mode (60 Hz)'}
              </button>
            </div>

            <div className="telemetry-grid">
              <div className="t-box">
                <div className="t-box__label">Active Refresh Rate</div>
                <div className="t-box__val" id="simHz">{onBattery ? '60 Hz' : '165 Hz'}</div>
                <div className="t-bar"><div className="t-bar__fill" id="simHzBar" style={{ width: onBattery ? '36%' : '92%' }} /></div>
              </div>
              <div className="t-box">
                <div className="t-box__label">Panel Power Draw</div>
                <div className="t-box__val" id="simWatt">{onBattery ? '2.4 W' : '6.8 W'}</div>
                <div className="t-bar"><div className="t-bar__fill" id="simWattBar" style={{ width: onBattery ? '28%' : '76%' }} /></div>
              </div>
              <div className="t-box">
                <div className="t-box__label">Frame Interval</div>
                <div className="t-box__val" id="simFrame">{onBattery ? '16.67 ms' : '6.06 ms'}</div>
                <div className="t-bar"><div className="t-bar__fill" id="simFrameBar" style={{ width: onBattery ? '36%' : '92%' }} /></div>
              </div>
              <div className="t-box">
                <div className="t-box__label">Tray Memory</div>
                <div className="t-box__val">9.4 MB</div>
                <div className="t-bar"><div className="t-bar__fill" style={{ width: '14%' }} /></div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Clear Installation Instructions */}
        <section className="container gaming-section" id="installation">
          <div className="gaming-section__header">
            <div className="section-kicker">Setup Guide</div>
            <h2>Installation Instructions</h2>
            <p>
              Ready in under a minute on Windows 10 or Windows 11—zero third-party GPU drivers or background services required.
            </p>
          </div>

          <div className="g-3col">
            <article className="g-card reveal">
              <span className="install-step-num">01</span>
              <h3>Download Application</h3>
              <p>
                Click <strong>Download Now</strong> to get the standalone <code>autorefresh.exe</code> utility—no runtime or extra setup required.
              </p>
            </article>

            <article className="g-card reveal">
              <span className="install-step-num">02</span>
              <h3>Run &amp; Check System Tray</h3>
              <p>
                Launch <code>autorefresh.exe</code>. It automatically detects supported display refresh rates and shows your live Hz icon in the tray.
              </p>
            </article>

            <article className="g-card reveal">
              <span className="install-step-num">03</span>
              <h3>Toggle Run on Startup</h3>
              <p>
                Right-click the tray icon to switch between <strong>Auto Mode</strong>, <strong>Force Max/Min</strong>, desktop notifications, and <strong>Run on Startup</strong>.
              </p>
            </article>
          </div>
        </section>

        {/* 4. Architecture & Win32 Display Pipeline */}
        <section className="container gaming-section" id="architecture">
          <div className="gaming-section__header">
            <div className="section-kicker">System Internals</div>
            <h2>4-Layer Python + Win32 Architecture</h2>
            <p>
              Inside <code>autorefresh.py</code>: dynamic Pillow tray rendering wired directly to <code>ctypes.windll.user32</code> display settings and Windows Registry startup.
            </p>
          </div>

          <div className="arch-flow">
            <div className="arch-node reveal">
              <span className="arch-kicker">Layer 01 · Tray UI</span>
              <h3>pystray + Pillow</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                <code>create_dynamic_icon</code> renders a 64×64 live-Hz badge with glowing status pill and toast alerts.
              </p>
            </div>

            <div className="arch-node reveal">
              <span className="arch-kicker">Layer 02 · Power Monitor</span>
              <h3>psutil Sensor Loop</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Queries <code>psutil.sensors_battery()</code> to switch between <code>max(supported)</code> and <code>min(supported)</code>.
              </p>
            </div>

            <div className="arch-node reveal">
              <span className="arch-kicker">Layer 03 · Struct Marshaling</span>
              <h3>ctypes DEVMODEW</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Matches current resolution and bit depth (<code>dmPelsWidth</code>, <code>dmPelsHeight</code>, <code>dmBitsPerPel</code>).
              </p>
            </div>

            <div className="arch-node reveal">
              <span className="arch-kicker">Layer 04 · Win32 Kernel</span>
              <h3>user32.dll + winreg</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Applies atomic frequency updates via <code>ChangeDisplaySettingsW</code> and startup keys via <code>winreg</code>.
              </p>
            </div>
          </div>

          <div className="g-2col">
            <article className="g-card reveal">
              <h3>Win32 Display Mode Pipeline (<code>autorefresh.py</code>)</h3>
              <p>Exact Win32 calls invoked through <code>ctypes.windll.user32</code>:</p>
              <pre className="terminal-box">
{`user32.EnumDisplaySettingsW(None, mode_idx, byref(devmode))
target = max(supported) if battery.power_plugged else min(supported)
devmode.dmDisplayFrequency = target
devmode.dmFields = DM_DISPLAYFREQUENCY  # 0x400000
user32.ChangeDisplaySettingsW(byref(devmode), CDS_UPDATEREGISTRY)`}
              </pre>
            </article>

            <article className="g-card reveal">
              <h3>Technical Specifications</h3>
              <table className="spec-table">
                <tbody>
                  <tr><th>Target OS</th><td>Windows 10 &amp; Windows 11 (x64)</td></tr>
                  <tr><th>Core Engine</th><td>Python 3 + Win32 <code>ctypes</code></td></tr>
                  <tr><th>Tray &amp; Sensors</th><td><code>pystray</code>, <code>Pillow</code>, <code>psutil</code></td></tr>
                  <tr><th>Win32 APIs</th><td><code>EnumDisplaySettingsW</code>, <code>ChangeDisplaySettingsW</code></td></tr>
                  <tr><th>Distribution</th><td>Standalone Windows App (<code>autorefresh.exe</code>)</td></tr>
                </tbody>
              </table>
            </article>
          </div>
        </section>

        {/* 5. Programming Languages & Stack */}
        <section className="container gaming-section" id="tech-stack">
          <div className="gaming-section__header">
            <div className="section-kicker">Core Technologies</div>
            <h2>Programming Languages &amp; Stack</h2>
            <p>
              Native Windows desktop technologies chosen for fast startup, zero background bloat, and reliable display switching.
            </p>
          </div>

          <div className="lang-grid">
            {/* Python Official Emblem */}
            <article className="lang-card reveal">
              <div className="lang-emblem" aria-hidden="true">
                <svg width="46" height="46" viewBox="0 0 128 128" fill="none">
                  <path d="M63.4 9.5c-26.6 0-24.9 11.5-24.9 11.5l.1 12h25.4v3.6H28.5S11.5 34.6 11.5 61.5c0 26.8 14.9 25.9 14.9 25.9h8.9V75s-.5-14.9 14.7-14.9h25.2s14.2.2 14.2-13.7V23.5S91.6 9.5 63.4 9.5ZM49.5 17.6a4.6 4.6 0 1 1 0 9.2 4.6 4.6 0 0 1 0-9.2Z" fill="#3776AB" />
                  <path d="M64.6 118.5c26.6 0 24.9-11.5 24.9-11.5l-.1-12H64v-3.6h35.5s17 2 17-24.9c0-26.8-14.9-25.9-14.9-25.9h-8.9V53s.5 14.9-14.7 14.9H52.8S38.6 67.7 38.6 81.6v22.9s-2.2 14 26 14Zm13.9-8.1a4.6 4.6 0 1 1 0-9.2 4.6 4.6 0 0 1 0 9.2Z" fill="#FFD43B" />
                </svg>
              </div>
              <h3>Python 3</h3>
              <p>Core daemon logic in <code>autorefresh.py</code> with <code>psutil</code> &amp; <code>winreg</code>.</p>
            </article>

            {/* Win32 ctypes / user32.dll */}
            <article className="lang-card reveal">
              <div className="lang-emblem" aria-hidden="true">
                <svg width="42" height="42" viewBox="0 0 64 64" fill="none">
                  <rect x="6" y="6" width="24" height="24" rx="2" fill="#00A4EF" />
                  <rect x="34" y="6" width="24" height="24" rx="2" fill="#2899F5" />
                  <rect x="6" y="34" width="24" height="24" rx="2" fill="#0078D4" />
                  <rect x="34" y="34" width="24" height="24" rx="2" fill="#005A9E" />
                </svg>
              </div>
              <h3>Win32 C-Types</h3>
              <p>Direct <code>user32.dll</code> <code>DEVMODEW</code> calls for display switching.</p>
            </article>

            {/* Pillow & pystray */}
            <article className="lang-card reveal">
              <div className="lang-emblem" aria-hidden="true">
                <svg width="46" height="46" viewBox="0 0 64 64" fill="none">
                  <rect x="8" y="10" width="48" height="44" rx="10" fill="#18181f" stroke="#ff3b5c" strokeWidth="2.5" />
                  <text x="32" y="36" textAnchor="middle" fontFamily="Segoe UI, sans-serif" fontWeight="800" fontSize="20" fill="#ffffff">Hz</text>
                  <rect x="20" y="43" width="24" height="4.5" rx="2.2" fill="#ff8a00" />
                </svg>
              </div>
              <h3>Pillow + pystray</h3>
              <p>Supersampled live-Hz system tray icon and Windows toast alerts.</p>
            </article>

            {/* PyInstaller */}
            <article className="lang-card reveal">
              <div className="lang-emblem" aria-hidden="true">
                <svg width="46" height="46" viewBox="0 0 64 64" fill="none">
                  <path d="M10 18l22-10 22 10v26L32 54 10 44V18Z" fill="#ff3b5c" />
                  <path d="M10 18l22 10v26L10 44V18Z" fill="#be123c" />
                  <path d="M10 18l22-10 22 10-22 10-22-10Z" fill="#ff8a00" />
                  <circle cx="44" cy="44" r="14" fill="#18181f" stroke="#ff8a00" strokeWidth="2" />
                  <circle cx="44" cy="44" r="5" fill="#ff3b5c" />
                  <circle cx="44" cy="44" r="2" fill="#ffffff" />
                </svg>
              </div>
              <h3>PyInstaller 6.20</h3>
              <p>Packages into standalone <code>autorefresh.exe</code> with zero dependencies.</p>
            </article>
          </div>
        </section>

        {/* 6. Bottom CTA */}
        <section className="container gaming-section">
          <div className="gaming-bottom-cta reveal">
            <div>
              <h2 style={{ fontSize: 'clamp(1.5rem,2.6vw,2rem)', marginBottom: 8 }}>
                Maximize frame rate on AC. Save hours on battery.
              </h2>
              <p style={{ color: '#a1a1aa', maxWidth: '52ch' }}>
                Download Auto Refresh Rate Switcher and automate your gaming laptop display in seconds.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a
                href={EXE_URL}
                download="autorefresh.exe"
                className="btn-gaming-download"
                onClick={() => setDownloadStarted(true)}
              >
                Download Now
              </a>
              <a
                href="/donate"
                className="btn btn-outline"
                style={{ color: '#ffffff', borderColor: 'rgba(255,255,255,0.28)' }}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/donate');
                }}
              >
                Support Project
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-bottom" style={{ borderTop: 'none', paddingTop: 0 }}>
            <div>Auto Refresh Rate Switcher · Gaming Laptop Display &amp; Power Utility</div>
            <div className="footer-legal">
              <a href="/" onClick={(e) => { e.preventDefault(); navigate('/'); }}>Back to App Portal</a>
              <a href="/safedrivecleaner" onClick={(e) => { e.preventDefault(); navigate('/safedrivecleaner'); }}>SafeDrive Cleaner</a>
              <a href="/docs" onClick={(e) => { e.preventDefault(); navigate('/docs'); }}>Documentation</a>
              <a href="/donate" onClick={(e) => { e.preventDefault(); navigate('/donate'); }}>Support Project</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
