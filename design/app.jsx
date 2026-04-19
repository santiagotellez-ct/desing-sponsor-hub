// Main app — mounts the macOS browser frame + Sponsor Hub dashboard
const { useState, useEffect } = React;

function BrowserFrame({ children, url }) {
  const { Icons } = window;
  return (
    <div style={{
      width: '100%', height: '100%',
      borderRadius: 14, overflow: 'hidden',
      background: '#f3f4f6',
      boxShadow: '0 0 0 1px rgba(15,23,42,0.12), 0 30px 80px -20px rgba(15,23,42,0.3)',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* Tab bar */}
      <div style={{
        height: 40, background: 'linear-gradient(to bottom, #e9ebef 0%, #e2e5e9 100%)',
        borderBottom: '1px solid rgba(15,23,42,0.08)',
        display: 'flex', alignItems: 'center', padding: '0 14px', gap: 12, flexShrink: 0,
      }}>
        {/* Traffic lights */}
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57', boxShadow: '0 0 0 0.5px rgba(0,0,0,0.1) inset' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#febc2e', boxShadow: '0 0 0 0.5px rgba(0,0,0,0.1) inset' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28c840', boxShadow: '0 0 0 0.5px rgba(0,0,0,0.1) inset' }} />
        </div>

        {/* Navigation */}
        <div style={{ display: 'flex', gap: 2, color: '#6b7280', marginLeft: 8 }}>
          <button style={tabBtn}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6" /></svg></button>
          <button style={tabBtn}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg></button>
        </div>

        {/* URL bar */}
        <div style={{
          flex: 1, maxWidth: 520, margin: '0 auto',
          height: 26, background: '#fff',
          borderRadius: 6, border: '1px solid rgba(15,23,42,0.08)',
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '0 10px', fontSize: 12, color: '#4b5563',
        }}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
          <span style={{ fontWeight: 500, color: '#374151' }}>sponsors.colombiatech.co</span>
          <span style={{ color: '#9ca3af' }}>{url}</span>
        </div>

        <div style={{ display: 'flex', gap: 4, color: '#6b7280' }}>
          <button style={tabBtn}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="M17 8l-5-5-5 5" /><path d="M12 3v12" /></svg></button>
          <button style={tabBtn}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14" /></svg></button>
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflow: 'hidden', background: 'var(--bg)' }}>
        {children}
      </div>
    </div>
  );
}

const tabBtn = {
  width: 24, height: 24, borderRadius: 5, border: 'none',
  background: 'transparent', cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  color: 'inherit',
};

function TopBar({ currentRoute, onToggleSidebar }) {
  const { Icons } = window;
  const titleMap = {
    dashboard: 'General',
    entregables: 'Entregables',
    reuniones: 'Reuniones',
    calendario: 'Calendario',
    planes: 'Mis planes',
    documentos: 'Documentos',
  };

  return (
    <header style={{
      height: 52, borderBottom: '1px solid var(--border)',
      background: 'var(--surface)',
      display: 'flex', alignItems: 'center', padding: '0 20px', gap: 12,
      flexShrink: 0, position: 'relative', zIndex: 2,
    }}>
      <button onClick={onToggleSidebar} style={{
        width: 32, height: 32, borderRadius: 7, border: 'none',
        background: 'transparent', cursor: 'pointer', color: 'var(--muted-strong)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
      onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-elev)'}
      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
        <Icons.PanelLeft size={15} />
      </button>
      <div style={{ width: 1, height: 16, background: 'var(--border)' }} />

      {/* Breadcrumb */}
      <nav style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
        <span style={{ color: 'var(--muted)' }}>Sponsor Hub</span>
        <Icons.ChevronRight size={12} style={{ color: 'var(--muted)' }} />
        <span style={{ color: 'var(--ink)', fontWeight: 500 }}>{titleMap[currentRoute]}</span>
      </nav>

      {/* Right */}
      <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
        <button style={iconBtn} onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-elev)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
          <Icons.Bell size={14} />
          <span style={{ position: 'absolute', top: 6, right: 6, width: 6, height: 6, borderRadius: '50%', background: '#ef4444' }} />
        </button>
        <div style={{ width: 1, height: 16, background: 'var(--border)' }} />
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8, padding: '4px 10px 4px 4px',
          borderRadius: 18, background: 'var(--surface-elev)', border: '1px solid var(--border)',
        }}>
          <div style={{
            width: 22, height: 22, borderRadius: '50%', background: 'var(--ink)', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 10, fontWeight: 600,
          }}>S</div>
          <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--ink)' }}>Santiago</span>
          <Icons.ChevronDown size={11} style={{ color: 'var(--muted)' }} />
        </div>
      </div>
    </header>
  );
}

const iconBtn = {
  width: 32, height: 32, borderRadius: 7, border: 'none',
  background: 'transparent', cursor: 'pointer', color: 'var(--muted-strong)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  position: 'relative',
};

function App() {
  const sponsor = window.SPONSOR_DATA;
  const [route, setRoute] = useState(() => localStorage.getItem('sh-route') || 'dashboard');
  const [tweaks, setTweaks] = useState(window.TWEAK_DEFAULTS || {});

  useEffect(() => { localStorage.setItem('sh-route', route); }, [route]);

  // Edit mode wiring
  useEffect(() => {
    const handler = (e) => {
      if (e.data?.type === '__activate_edit_mode') setTweaks(t => ({ ...t, _panelOpen: true }));
      if (e.data?.type === '__deactivate_edit_mode') setTweaks(t => ({ ...t, _panelOpen: false }));
    };
    window.addEventListener('message', handler);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', handler);
  }, []);

  const urlMap = {
    dashboard: '/dashboard',
    entregables: '/dashboard/entregables',
    reuniones: '/dashboard/reuniones',
    calendario: '/dashboard/calendario',
    planes: '/dashboard/planes',
    documentos: '/dashboard/documentos',
  };

  const views = {
    dashboard:   window.DashboardView,
    entregables: window.EntregablesView,
    reuniones:   window.ReunionesView,
    calendario:  window.CalendarioView,
    planes:      window.PlanesView,
    documentos:  window.DocumentosView,
  };
  const CurrentView = views[route];

  return (
    <div style={{
      width: '100vw', height: '100vh',
      background: 'var(--app-bg)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 32, boxSizing: 'border-box',
    }}>
      <div style={{ width: '100%', maxWidth: 1440, height: '100%', maxHeight: 900, display: 'flex' }}>
        <BrowserFrame url={urlMap[route]}>
          <div style={{ display: 'flex', height: '100%', position: 'relative' }}>
            <window.Sidebar currentRoute={route} onNavigate={setRoute} sponsor={sponsor} />
            <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <TopBar currentRoute={route} onToggleSidebar={() => {}} />
              <div style={{ flex: 1, overflowY: 'auto', position: 'relative' }}>
                <div key={route} style={{
                  padding: '28px 36px', maxWidth: 1200, margin: '0 auto',
                  animation: 'fadeSlide .35s ease',
                }}>
                  {CurrentView && <CurrentView sponsor={sponsor} onNavigate={setRoute} />}
                </div>
              </div>
            </main>
          </div>
        </BrowserFrame>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
