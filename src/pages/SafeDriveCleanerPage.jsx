import { useState } from 'react';
import AppHeader from '../components/AppHeader';
import { DownloadArrowIcon } from '../components/Icons';

const INSTALLER_URL =
  'https://github.com/beatz-maaraz/SafeDriveCleaner/raw/master/Step-by-step%20installer/SafeDriveCleanerSetup-3.3.6.exe';

const NAV_LINKS = [
  { id: 'drive-analysis', label: 'Drive Analysis' },
  { id: 'cache-wiping', label: 'Cache Wiping' },
  { id: 'secure-deletion', label: 'Secure Deletion' },
  { id: 'performance', label: 'Performance' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'tech-stack', label: 'Tech Stack' },
];

const SCAN_TABS = [
  {
    id: 'all',
    label: 'All (18.4 GB)',
    summary: '78% used · 18.4 GB reclaimable',
    osW: '42%',
    devW: '22%',
    bloatW: '14%',
    items: [
      { path: 'C:\\Dev\\*\\node_modules', size: '6.4 GB', tag: 'Build Bloat', safe: true },
      { path: 'C:\\Users\\*\\.gradle\\caches', size: '4.8 GB', tag: 'Keep Newest', safe: true },
      { path: 'C:\\Users\\*\\AppData\\Local\\Temp', size: '2.6 GB', tag: 'Zero-Risk', safe: true },
    ],
  },
  {
    id: 'dev',
    label: 'Dev & IDE (11.2 GB)',
    summary: 'Dev caches · 11.2 GB reclaimable',
    osW: '42%',
    devW: '28%',
    bloatW: '8%',
    items: [
      { path: 'C:\\Dev\\*\\node_modules', size: '6.4 GB', tag: 'Build Bloat', safe: true },
      { path: 'C:\\Users\\*\\.gradle\\caches', size: '3.2 GB', tag: 'Keep Newest', safe: true },
      { path: 'C:\\Users\\*\\.cargo\\registry', size: '1.6 GB', tag: 'Rebuildable', safe: true },
    ],
  },
  {
    id: 'browser',
    label: 'GPU & Web (4.6 GB)',
    summary: 'Browser & GPU · 4.6 GB reclaimable',
    osW: '42%',
    devW: '12%',
    bloatW: '20%',
    items: [
      { path: 'Edge\\User Data\\Default\\Cache', size: '2.1 GB', tag: 'Browser Cache', safe: true },
      { path: 'Chrome\\Default\\GPUCache', size: '1.5 GB', tag: 'GPU Shader', safe: true },
      { path: 'DirectX\\ShaderCache', size: '1.0 GB', tag: 'Zero-Risk', safe: true },
    ],
  },
  {
    id: 'temp',
    label: 'Win Temp (2.6 GB)',
    summary: 'System temp · 2.6 GB reclaimable',
    osW: '42%',
    devW: '10%',
    bloatW: '24%',
    items: [
      { path: 'C:\\Windows\\Temp', size: '1.4 GB', tag: 'Zero-Risk', safe: true },
      { path: 'SoftwareDistribution\\Download', size: '0.8 GB', tag: 'Update Cache', safe: true },
      { path: 'Recycle Bin (Guarded)', size: '0.4 GB', tag: 'Verified', safe: true },
    ],
  },
];

export default function SafeDriveCleanerPage({ navigate }) {
  const [downloadStarted, setDownloadStarted] = useState(false);
  const [trimmed, setTrimmed] = useState(false);
  const [scanTab, setScanTab] = useState('all');
  const [scanning, setScanning] = useState(false);
  const [scanNote, setScanNote] = useState('142,810 files · 0.42s');

  const currentTab = SCAN_TABS.find((t) => t.id === scanTab) || SCAN_TABS[0];

  const ramVal = trimmed ? '24 MB' : '38 MB';
  const ramPct = trimmed ? '15%' : '24%';
  const startupVal = trimmed ? '9 ms' : '11 ms';

  function runPreviewScan() {
    if (scanning) return;
    setScanning(true);
    setScanNote('Scanning NTFS via Rust...');
    setTimeout(() => {
      setScanning(false);
      setScanNote('142,810 files · 0.41s');
    }, 650);
  }

  function scrollToSection(e, id) {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="sdc-page">
      <a href="#sdc-main" className="sr-only">Skip to main content</a>

      <AppHeader
        title="SafeDrive Cleaner"
        iconSrc="/assets/apps/safedrive-icon.png"
        badgeText="v3.3.6"
        badgeType="version"
        headerClassName="sdc-header"
        links={NAV_LINKS}
        navigate={navigate}
        homeRoute="/safedrivecleaner"
      />

      <main id="sdc-main">
        {/* Hero Section */}
        <section className="sdc-hero">
          <div className="container sdc-hero__grid">
            <div>
              <div className="sdc-brand-chip">
                <img src="/assets/apps/safedrive-icon.png" alt="SafeDrive Cleaner icon" />
                <span>SafeDrive Cleaner v3.3.6 · Windows 11 C# WPF + Rust Core</span>
              </div>

              <h1 className="hero__title">Deep disk cleaning powered by native Rust scan speed</h1>
              <p className="hero__desc">
                Analyze <code>C:\</code> in seconds with multi-core NTFS scanning (<code>safedrive_core.dll</code>), wipe
                rebuildable browser and developer caches, verify duplicates via parallel SHA-256 hashing, and delete
                safely with mandatory confirmation guardrails.
              </p>

              <div className="sdc-cta-row">
                <a
                  href={INSTALLER_URL}
                  download="SafeDriveCleanerSetup-3.3.6.exe"
                  className="btn btn-download"
                  id="downloadBtn"
                  onClick={() => setDownloadStarted(true)}
                >
                  <DownloadArrowIcon />
                  Download Now
                </a>
                <a
                  href="#architecture"
                  className="btn btn-outline"
                  onClick={(e) => scrollToSection(e, 'architecture')}
                >
                  Explore Architecture
                </a>
              </div>

              <div className="sdc-download-meta">
                <span>Installer: <code>SafeDriveCleanerSetup-3.3.6.exe</code> (3.0 MB)</span>
                <span>·</span>
                <span>Requires Windows 10/11 (x64) · .NET 10 WPF</span>
              </div>

              <div className={`sdc-download-notice${downloadStarted ? ' visible' : ''}`} id="downloadNotice" role="status">
                Starting download: <strong>SafeDriveCleanerSetup-3.3.6.exe</strong> (Build 3.3.6 · Rust <code>jwalk</code> + <code>rayon</code> native core included).
              </div>
            </div>

            <div className="sdc-window" aria-label="SafeDrive Cleaner live preview">
              <div className="sdc-window__bar">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <img src="/assets/apps/safedrive-icon.png" alt="" width="18" height="18" style={{ borderRadius: 4 }} />
                  <span>SafeDrive Cleaner — Local Disk (C:)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <button
                    type="button"
                    className={`sdc-scan-btn${scanning ? ' is-scanning' : ''}`}
                    onClick={runPreviewScan}
                  >
                    {scanning ? 'Scanning...' : 'Quick Scan'}
                  </button>
                  <div className="sdc-window__dots" aria-hidden="true">
                    <span /><span /><span />
                  </div>
                </div>
              </div>
              <div className="sdc-window__body">
                <div className="sdc-window__tabs" role="tablist" aria-label="Scan categories">
                  {SCAN_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={scanTab === tab.id}
                      className={`sdc-window__tab${scanTab === tab.id ? ' is-active' : ''}`}
                      onClick={() => setScanTab(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="drive-meter">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, fontSize: '0.84rem', flexWrap: 'wrap' }}>
                    <strong>Local Disk (C:) Analysis</strong>
                    <span style={{ color: 'var(--text-muted)' }}>{currentTab.summary}</span>
                  </div>
                  <div className={`drive-meter__bar${scanning ? ' is-scanning' : ''}`} aria-hidden="true">
                    <div className="seg-os" style={{ width: currentTab.osW }} title="Protected OS" />
                    <div className="seg-dev" style={{ width: currentTab.devW }} title="IDE / SDK & Dev" />
                    <div className="seg-bloat" style={{ width: currentTab.bloatW }} title="Reclaimable Bloat & Caches" />
                  </div>
                  <div className="pill-row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      <span className="tag-pill">OS Protected</span>
                      <span className="tag-pill tag-pill--accent">
                        <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                          <path d="M3 8.5l3 3 7-7" />
                        </svg>
                        Safe to Clean
                      </span>
                    </div>
                    <span className="sdc-scan-speed">{scanNote}</span>
                  </div>
                </div>

                <div className="sdc-preview-list" aria-label="Detected reclaimable targets">
                  {currentTab.items.map((item) => (
                    <div key={item.path} className="sdc-preview-row">
                      <code className="sdc-preview-path">{item.path}</code>
                      <div className="sdc-preview-meta">
                        <span className="sdc-preview-tag">{item.tag}</span>
                        <strong>{item.size}</strong>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mini-stats">
                  <div className="mini-stat">
                    <strong>jwalk + rayon</strong>
                    <span>Multi-core NTFS &amp; SHA-256</span>
                  </div>
                  <div className="mini-stat">
                    <strong>Reparse-Safe</strong>
                    <span>Zero junction double-counts</span>
                  </div>
                  <div className="mini-stat">
                    <strong>Guarded Delete</strong>
                    <span>ConfirmationDialog enforced</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 1. Drive Analysis Breakdown */}
        <section className="container sdc-section" id="drive-analysis">
          <div className="sdc-section__header">
            <h2>Deep C: Drive Analysis &amp; Tree Explorer</h2>
            <p>
              Powered by <code>DriveTreeScannerService</code> and the native Rust <code>safedrive_core.dll</code> engine,
              SafeDrive Cleaner walks NTFS directories up to depth 5 without double-counting junctions or virtual mounts.
            </p>
          </div>

          <div className="sdc-3col">
            <article className="feature-panel reveal">
              <div className="panel-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3 6h6l2 2h10v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Z" />
                </svg>
              </div>
              <h3>Multi-Core NTFS Deep Scan</h3>
              <p>
                Parallel directory traversal with <code>jwalk</code> and single-pass <code>FileSystemEnumerable</code> sizing surfaces heavy folders in seconds.
              </p>
              <div className="pill-row">
                <span className="tag-pill">
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M3 4h10M3 8h7M3 12h5" />
                  </svg>
                  Depth 5 Tree
                </span>
                <span className="tag-pill">
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <rect x="2" y="10" width="3" height="4" /><rect x="6.5" y="6" width="3" height="8" /><rect x="11" y="3" width="3" height="11" />
                  </svg>
                  Share % Bars
                </span>
              </div>
            </article>

            <article className="feature-panel reveal">
              <div className="panel-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z" /><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
                </svg>
              </div>
              <h3>Dynamic Bloat Classification</h3>
              <p>
                Automatically tags <code>node_modules</code>, <code>.venv</code>, <code>build</code>, <code>GPUCache</code>, and AI model caches with instant search and heavy-folder filters.
              </p>
              <div className="pill-row">
                <span className="tag-pill tag-pill--accent">
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M4 5l4-3 4 3v6l-4 3-4-3V5Z" />
                  </svg>
                  Build Bloat
                </span>
                <span className="tag-pill tag-pill--accent">
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M3 8.5l3 3 7-7" />
                  </svg>
                  Safe Cache
                </span>
              </div>
            </article>

            <article className="feature-panel reveal">
              <div className="panel-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
                </svg>
              </div>
              <h3>SHA-256 Duplicate &amp; App Audit</h3>
              <p>
                Filters duplicates by byte size first before parallel <code>rayon</code> + <code>sha2</code> hashing, and flags leftover folders or matched setup EXEs.
              </p>
              <div className="pill-row">
                <span className="tag-pill">
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <circle cx="8" cy="8" r="5.5" /><path d="M8 5v3l2 1.5" />
                  </svg>
                  Keep Newest / Oldest
                </span>
                <span className="tag-pill">
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M8 2v8m0 0l-3-3m3 3l3-3M3 13h10" />
                  </svg>
                  Matched EXEs
                </span>
              </div>
            </article>
          </div>
        </section>

        {/* 2. Cache Wiping & Secure Deletion Mechanics */}
        <section className="container sdc-section" id="cache-wiping">
          <div className="sdc-2col">
            <article className="feature-panel reveal">
              <div className="panel-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />
                </svg>
              </div>
              <h2>Precision Cache Wiping</h2>
              <p>
                <code>SafeCacheScanner</code> separates zero-risk clutter from sensitive folders across four filterable
                tiers—keeping your newest IDE and Android SDK versions intact via <code>KeepNewestSdkVersions</code>.
              </p>
              <div className="pill-row">
                <span className="tag-pill tag-pill--accent">
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M3 8.5l3 3 7-7" />
                  </svg>
                  Zero-Risk &amp; Temp
                </span>
                <span className="tag-pill">Browser &amp; GPU Caches</span>
                <span className="tag-pill">Dev &amp; IDE Caches</span>
                <span className="tag-pill">Windows Update Cache</span>
              </div>
            </article>

            <article className="feature-panel reveal" id="secure-deletion">
              <div className="panel-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3Z" /><path d="M9 12l2 2 4-4" />
                </svg>
              </div>
              <h2>Secure Deletion Mechanics</h2>
              <p>
                No silent destructive deletes. <code>CleanupAnalysisService</code> routes every cleanup through{' '}
                <code>ConfirmationDialog</code> with item-by-item review, Recycle Bin support, reparse-point guards, and
                extra verification checkboxes for sensitive items.
              </p>
              <div className="pill-row">
                <span className="tag-pill tag-pill--accent">
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M8 2l5 2v4c0 3.2-2.1 5.8-5 7-2.9-1.2-5-3.8-5-7V4l5-2Z" />
                  </svg>
                  Mandatory Confirmation
                </span>
                <span className="tag-pill">Reparse-Point Safe</span>
                <span className="tag-pill">Protected OS Guard</span>
              </div>
            </article>
          </div>
        </section>

        {/* 3. Live Performance Indicator */}
        <section className="container sdc-section" id="performance">
          <div className="perf-panel reveal">
            <div>
              <div className="perf-live-badge">
                <span className="perf-dot" aria-hidden="true" />
                <span>LIVE PERFORMANCE INDICATOR</span>
              </div>
              <h2 style={{ fontSize: 'clamp(1.45rem,2.6vw,1.9rem)', marginBottom: 10 }}>
                Low-RAM Footprint &amp; Instant Startup
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>
                Built with <code>MemoryManager.cs</code> heap/LOH compaction, <code>SetProcessWorkingSetSizeEx</code> trimming, UI virtualization, and cached JSON startup reports (<code>scan_report.json</code>) that load in milliseconds.
              </p>
              <button type="button" className="btn btn-primary" id="trimMemoryBtn" onClick={() => setTrimmed((v) => !v)}>
                {trimmed ? 'Working Set Trimmed (24 MB)' : 'Simulate Heap Trim & Refresh Telemetry'}
              </button>
            </div>

            <div className="perf-metrics">
              <div className="perf-metric">
                <div className="perf-metric__label">Working Set RAM</div>
                <div className="perf-metric__val" id="ramVal">{ramVal}</div>
                <div className="perf-meter-track">
                  <div className="perf-meter-fill" id="ramBar" style={{ width: ramPct }} />
                </div>
              </div>
              <div className="perf-metric">
                <div className="perf-metric__label">Cached Startup Load</div>
                <div className="perf-metric__val" id="startupVal">{startupVal}</div>
                <div className="perf-meter-track">
                  <div className="perf-meter-fill" style={{ width: '14%' }} />
                </div>
              </div>
              <div className="perf-metric">
                <div className="perf-metric__label">Native Engine</div>
                <div className="perf-metric__val" style={{ fontSize: '1.05rem' }}>safedrive_core.dll</div>
                <div className="perf-meter-track">
                  <div className="perf-meter-fill" style={{ width: '92%' }} />
                </div>
              </div>
              <div className="perf-metric">
                <div className="perf-metric__label">Icon LRU Cache Cap</div>
                <div className="perf-metric__val" id="lruVal">160 (~350 KB)</div>
                <div className="perf-meter-track">
                  <div className="perf-meter-fill" style={{ width: '35%' }} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Installed Apps, Tray Flyout & Activity Logs */}
        <section className="container sdc-section" id="apps-suite">
          <div className="sdc-section__header">
            <h2>Installed Apps, System Tray &amp; Audit History</h2>
            <p>
              Beyond disk trees and caches, SafeDrive Cleaner consolidates desktop app management, tray-first quick
              actions, and color-coded activity logging in one lightweight shell.
            </p>
          </div>

          <div className="sdc-3col">
            <article className="feature-panel reveal">
              <div className="panel-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" />
                  <rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" />
                </svg>
              </div>
              <h3>Installed Apps &amp; Leftovers</h3>
              <p>
                <code>UninstalledAppDetector</code> indexes <code>HKLM</code>, <code>HKCU</code>, and Microsoft Store (<code>Appx</code>) packages alongside orphaned folders and matched setup EXEs in Downloads.
              </p>
              <div className="pill-row">
                <span className="tag-pill">Registry + Appx</span>
                <span className="tag-pill">Matched EXEs</span>
              </div>
            </article>

            <article className="feature-panel reveal">
              <div className="panel-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" />
                </svg>
              </div>
              <h3>WinForms Tray &amp; Auto-Updater</h3>
              <p>
                <code>TrayFlyoutWindow</code> offers instant <strong>Quick Clear Temp</strong> and <strong>Scan C: Drive</strong> triggers, while <code>AppUpdateService</code> detects newer setup releases locally.
              </p>
              <div className="pill-row">
                <span className="tag-pill">Tray Flyout</span>
                <span className="tag-pill">Inno Setup 7</span>
              </div>
            </article>

            <article className="feature-panel reveal">
              <div className="panel-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 6h16M4 12h16M4 18h10" />
                </svg>
              </div>
              <h3>Structured Activity History</h3>
              <p>
                <code>HistoryGrid</code> records up to 300 bounded events tagged as <code>Scan</code>, <code>Cleaned</code>, <code>Memory</code>, <code>Update</code>, or <code>Error</code> with one-click log export.
              </p>
              <div className="pill-row">
                <span className="tag-pill tag-pill--accent">
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M3 8.5l3 3 7-7" />
                  </svg>
                  Audit Trail
                </span>
                <span className="tag-pill">Copy Log</span>
              </div>
            </article>
          </div>
        </section>

        {/* 5. Hybrid Architecture & Native Core */}
        <section className="container sdc-section" id="architecture">
          <div className="sdc-section__header">
            <h2>Hybrid C# WPF + Rust Native Architecture</h2>
            <p>
              SafeDrive Cleaner separates responsive Windows 11 presentation from zero-allocation filesystem traversal
              and parallel hashing via a clean C-ABI boundary.
            </p>
          </div>

          <div className="arch-flow">
            <div className="arch-layer reveal">
              <span className="arch-step">Layer 01 · Presentation</span>
              <h3>.NET 10 WPF &amp; Tray UI</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Virtualized <code>DataGrid</code> &amp; <code>TreeView</code>, dual-layer vector nav icons, DWM dark corners, and <code>TrayFlyoutWindow</code>.
              </p>
            </div>

            <div className="arch-layer reveal">
              <span className="arch-step">Layer 02 · Orchestration</span>
              <h3>C# Services &amp; Guards</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                <code>DriveTreeScannerService</code>, <code>SafeCacheScanner</code>, <code>CleanupAnalysisService</code>, and <code>MemoryManager</code>.
              </p>
            </div>

            <div className="arch-layer arch-layer--rust reveal">
              <span className="arch-step">Layer 03 · Native Core</span>
              <h3>safedrive_core.dll (Rust)</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Parallel <code>rayon</code> + <code>sha2</code> hashing, UTF-16 path marshaling, and reparse-point filtering.
              </p>
            </div>

            <div className="arch-layer arch-layer--win32 reveal">
              <span className="arch-step">Layer 04 · OS Kernel</span>
              <h3>Win32 &amp; NTFS APIs</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                <code>FindFirstFileExW</code> (<code>LARGE_FETCH</code>), <code>GetFileAttributesW</code>, and <code>SetProcessWorkingSetSizeEx</code>.
              </p>
            </div>
          </div>

          <div className="sdc-2col">
            <article className="feature-panel reveal">
              <h3>Exported Native C-ABI Bridge (<code>lib.rs</code>)</h3>
              <p>
                <code>RustCoreEngine.cs</code> invokes these exact native entry points inside <code>safedrive_core.dll</code>:
              </p>
              <pre className="arch-code">
{`safedrive_engine_info(out_buf, out_cap)
safedrive_measure_path(utf16_path, ...)
safedrive_sha256_file(utf16_path, ...)
safedrive_hash_paths_parallel(paths, ...)
safedrive_trim_working_set()
safedrive_free_buffer(ptr, len)`}
              </pre>
            </article>

            <article className="feature-panel reveal">
              <h3>Technical Specifications &amp; Modules</h3>
              <table className="spec-table">
                <tbody>
                  <tr><th>Runtime &amp; UI</th><td>.NET 10.0 (<code>net10.0-windows</code>) · WPF + WinForms Tray</td></tr>
                  <tr><th>Native Engine</th><td>Rust <code>safedrive_core.dll</code> (<code>rayon</code>, <code>sha2</code>, <code>jwalk</code>)</td></tr>
                  <tr><th>Installer Package</th><td><code>SafeDriveCleanerSetup-3.3.6.exe</code> (Inno Setup + Uninstaller)</td></tr>
                  <tr><th>Startup Cache</th><td><code>%LocalAppData%\SafeDriveCleaner\scan_report.json</code></td></tr>
                  <tr><th>Project Modules</th><td><code>Views/</code>, <code>Services/</code>, <code>Helpers/</code>, <code>Converters/</code>, <code>Models/</code></td></tr>
                </tbody>
              </table>
            </article>
          </div>
        </section>

        {/* 6. Programming Languages & Core Stack */}
        <section className="container sdc-section" id="tech-stack">
          <div className="sdc-section__header">
            <h2>Programming Languages &amp; Stack</h2>
            <p>
              Every layer of SafeDrive Cleaner uses a purpose-built language—combining .NET desktop ergonomics with native
              Rust performance.
            </p>
          </div>

          <div className="lang-grid">
            {/* C# Official Multi-Facet Hexagon Emblem */}
            <article className="lang-card reveal">
              <div className="lang-emblem" aria-hidden="true">
                <svg width="48" height="48" viewBox="0 0 128 128" fill="none">
                  <path d="M115.4 30.7L67.1 2.9c-.8-.5-1.9-.7-3.1-.7-1.2 0-2.3.3-3.1.7l-48 27.9C11.2 31.8 10 34 10 36v55.7c0 1 .4 2.1 1 3.1l53-30.7 52.4-30.3c-.2-1.3-.5-2.5-1-3.1Z" fill="#9B4F96" />
                  <path d="M11 94.8c.7 1.1 1.7 2 2.9 2.7l48 27.6c.8.5 1.9.7 3.1.7 1.2 0 2.3-.3 3.1-.7l48-27.6c1.7-1 2.9-3.2 2.9-5.2V36.4c0-1-.3-1.9-.6-2.7L64 64 11 94.8Z" fill="#68217A" />
                  <path d="M116.4 33.7L64 64l52.4 30.3c1-1.1 1.6-2.6 1.6-4.1V36.4c0-.9-.3-1.9-1.6-2.7Z" fill="#813084" />
                  <path d="M64 31c-18.2 0-33 14.8-33 33s14.8 33 33 33c12.8 0 23.9-7.3 29.4-18l-14.3-8.3c-2.9 5.8-8.8 9.8-15.1 9.8-9.1 0-16.5-7.4-16.5-16.5S54.9 47.5 64 47.5c6.4 0 12 3.7 14.8 9.1l14.4-8.3C87.7 38 76.7 31 64 31Z" fill="#ffffff" />
                  <path d="M88.5 55.5h4.2v17h-4.2v-17Zm9.3 0h4.2v17h-4.2v-17Zm-13.3 4.2h21.5v4H84.5v-4Zm0 4.6h21.5v4H84.5v-4Z" fill="#ffffff" />
                </svg>
              </div>
              <h3>C# (.NET 10)</h3>
              <p>Services, async scan orchestration, Registry &amp; Appx detection, and memory trimming.</p>
            </article>

            {/* XAML / WPF Layered Fluent UI Emblem */}
            <article className="lang-card reveal">
              <div className="lang-emblem" aria-hidden="true">
                <svg width="46" height="46" viewBox="0 0 64 64" fill="none">
                  <rect x="6" y="12" width="44" height="36" rx="6" fill="#0078D4" opacity="0.25" />
                  <rect x="12" y="16" width="46" height="38" rx="6" fill="url(#xamlGrad)" />
                  <rect x="12" y="16" width="46" height="10" rx="4" fill="#004E8C" />
                  <circle cx="19" cy="21" r="1.7" fill="#7FE0FF" />
                  <circle cx="25" cy="21" r="1.7" fill="#ffffff" />
                  <path d="M26 32l-6 6 6 6M44 32l6 6-6 6" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M32 32l6 12M38 32l-6 12" stroke="#7FE0FF" strokeWidth="2.8" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="xamlGrad" x1="12" y1="16" x2="58" y2="54" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#0078D4" /><stop offset="1" stopColor="#004E8C" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h3>XAML (WPF)</h3>
              <p>Virtualized Windows 11 UI, dual-layer vector nav icons, and confirmation dialogs.</p>
            </article>

            {/* Rust Official Symmetrical 32-Tooth Gear + Bold Slab R */}
            <article className="lang-card lang-card--rust reveal">
              <div className="lang-emblem" aria-hidden="true">
                <svg width="50" height="50" viewBox="0 0 106 106" fill="none">
                  <g className="rust-gear-ring">
                    <path
                      fill="#18181B"
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M100.0 53.0L99.9 56.2L93.3 57.0L92.9 59.7L99.1 62.2L98.4 65.3L91.8 64.8L90.9 67.4L96.4 71.0L95.1 73.9L88.7 72.1L87.3 74.5L92.1 79.1L90.2 81.7L84.3 78.7L82.5 80.8L86.2 86.2L83.9 88.4L78.7 84.3L76.5 86.0L79.1 92.1L76.4 93.8L72.1 88.7L69.6 89.9L71.0 96.4L68.0 97.6L64.8 91.8L62.1 92.5L62.2 99.1L59.0 99.6L57.0 93.3L54.2 93.5L53.0 100.0L49.8 99.9L49.0 93.3L46.3 92.9L43.8 99.1L40.7 98.4L41.2 91.8L38.6 90.9L35.0 96.4L32.1 95.1L33.9 88.7L31.5 87.3L26.9 92.1L24.3 90.2L27.3 84.3L25.2 82.5L19.8 86.2L17.6 83.9L21.7 78.7L20.0 76.5L13.9 79.1L12.2 76.4L17.3 72.1L16.1 69.6L9.6 71.0L8.4 68.0L14.2 64.8L13.5 62.1L6.9 62.2L6.4 59.0L12.7 57.0L12.5 54.2L6.0 53.0L6.1 49.8L12.7 49.0L13.1 46.3L6.9 43.8L7.6 40.7L14.2 41.2L15.1 38.6L9.6 35.0L10.9 32.1L17.3 33.9L18.7 31.5L13.9 26.9L15.8 24.3L21.7 27.3L23.5 25.2L19.8 19.8L22.1 17.6L27.3 21.7L29.5 20.0L26.9 13.9L29.6 12.2L33.9 17.3L36.4 16.1L35.0 9.6L38.0 8.4L41.2 14.2L43.9 13.5L43.8 6.9L47.0 6.4L49.0 12.7L51.8 12.5L53.0 6.0L56.2 6.1L57.0 12.7L59.7 13.1L62.2 6.9L65.3 7.6L64.8 14.2L67.4 15.1L71.0 9.6L73.9 10.9L72.1 17.3L74.5 18.7L79.1 13.9L81.7 15.8L78.7 21.7L80.8 23.5L86.2 19.8L88.4 22.1L84.3 27.3L86.0 29.5L92.1 26.9L93.8 29.6L88.7 33.9L89.9 36.4L96.4 35.0L97.6 38.0L91.8 41.2L92.5 43.9L99.1 43.8L99.6 47.0L93.3 49.0L93.5 51.8ZM53 24a29 29 0 1 0 0 58 29 29 0 0 0 0-58Z"
                    />
                    <circle cx="53.0" cy="20.5" r="3.4" fill="#F2F2F2" />
                    <circle cx="83.9" cy="43.0" r="3.4" fill="#F2F2F2" />
                    <circle cx="72.1" cy="79.3" r="3.4" fill="#F2F2F2" />
                    <circle cx="33.9" cy="79.3" r="3.4" fill="#F2F2F2" />
                    <circle cx="22.1" cy="43.0" r="3.4" fill="#F2F2F2" />
                  </g>
                  <path
                    fill="#18181B"
                    d="M35 36h22.5c7.6 0 12.5 4 12.5 10.2 0 4.8-3.1 8.4-8.3 9.7l5.2 7.5c1.1 1.5 2 2 3.8 2H73v5.6H62.8c-2.4 0-3.9-.8-5.5-3.1l-6-9H45v6.5h4.8V71H35v-5.6h3.8V41.6H35V36Zm10 5.6v12.2h11c4.5 0 7.3-2.2 7.3-6.1 0-3.9-2.8-6.1-7.3-6.1H45Z"
                  />
                </svg>
              </div>
              <h3>Rust</h3>
              <p>Native <code>safedrive_core.dll</code> for parallel NTFS walks and SHA-256 hashing.</p>
            </article>

            {/* Windows 11 / Win32 Kernel Emblem */}
            <article className="lang-card reveal">
              <div className="lang-emblem" aria-hidden="true">
                <svg width="42" height="42" viewBox="0 0 64 64" fill="none">
                  <rect x="6" y="6" width="24" height="24" rx="2" fill="url(#win1)" />
                  <rect x="34" y="6" width="24" height="24" rx="2" fill="url(#win2)" />
                  <rect x="6" y="34" width="24" height="24" rx="2" fill="url(#win3)" />
                  <rect x="34" y="34" width="24" height="24" rx="2" fill="url(#win4)" />
                  <defs>
                    <linearGradient id="win1" x1="6" y1="6" x2="30" y2="30"><stop stopColor="#4CC2FF" /><stop offset="1" stopColor="#0078D4" /></linearGradient>
                    <linearGradient id="win2" x1="34" y1="6" x2="58" y2="30"><stop stopColor="#60CDFF" /><stop offset="1" stopColor="#0078D4" /></linearGradient>
                    <linearGradient id="win3" x1="6" y1="34" x2="30" y2="58"><stop stopColor="#2899F5" /><stop offset="1" stopColor="#005A9E" /></linearGradient>
                    <linearGradient id="win4" x1="34" y1="34" x2="58" y2="58"><stop stopColor="#2899F5" /><stop offset="1" stopColor="#004E8C" /></linearGradient>
                  </defs>
                </svg>
              </div>
              <h3>Win32 C-ABI</h3>
              <p>Direct <code>kernel32</code> calls for <code>FindFirstFileExW</code> and working-set trim.</p>
            </article>

            {/* Inno Setup Classic Box + Installer Disc Emblem */}
            <article className="lang-card reveal">
              <div className="lang-emblem" aria-hidden="true">
                <svg width="46" height="46" viewBox="0 0 64 64" fill="none">
                  <path d="M10 18l22-10 22 10v26L32 54 10 44V18Z" fill="#0067B8" />
                  <path d="M10 18l22 10v26L10 44V18Z" fill="#005A9E" />
                  <path d="M10 18l22-10 22 10-22 10-22-10Z" fill="#50B8FF" />
                  <circle cx="44" cy="44" r="14" fill="#ffffff" stroke="#004E8C" strokeWidth="2" />
                  <circle cx="44" cy="44" r="5" fill="#0067B8" />
                  <circle cx="44" cy="44" r="2" fill="#ffffff" />
                  <path d="M44 33v4M44 51v4M33 44h4M51 44h4" stroke="#00A4EF" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <h3>Inno Setup</h3>
              <p>Windows installer wizard (<code>.iss</code>) with bundled C# uninstaller executable.</p>
            </article>
          </div>
        </section>

        {/* 7. Bottom Download Call-to-Action */}
        <section className="container sdc-section">
          <div className="sdc-bottom-cta reveal">
            <div>
              <h2 style={{ fontSize: 'clamp(1.5rem,2.6vw,2rem)', marginBottom: 8 }}>
                Ready to reclaim your C: drive safely?
              </h2>
              <p style={{ color: '#cbd5e1', maxWidth: '52ch' }}>
                Download SafeDrive Cleaner v3.3.6 for Windows 10/11 with the native Rust deep-scan engine included.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a
                href={INSTALLER_URL}
                download="SafeDriveCleanerSetup-3.3.6.exe"
                className="btn btn-download"
                onClick={() => setDownloadStarted(true)}
              >
                Download v3.3.6
              </a>
              <a
                href="/donate"
                className="btn btn-outline"
                style={{ color: '#ffffff', borderColor: 'rgba(255,255,255,0.35)' }}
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
            <div>SafeDrive Cleaner v3.3.6 · C# WPF (.NET 10) + Rust Native Core</div>
            <div className="footer-legal">
              <a href="/" onClick={(e) => { e.preventDefault(); navigate('/'); }}>Back to App Portal</a>
              <a href="/docs" onClick={(e) => { e.preventDefault(); navigate('/docs'); }}>Documentation</a>
              <a href="/donate" onClick={(e) => { e.preventDefault(); navigate('/donate'); }}>Support Project</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
