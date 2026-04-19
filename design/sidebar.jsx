// Sidebar — exact structure from the original project
// Sections: Menú Principal (Dashboard, Entregables, Reuniones, Calendario, Mis Planes, Documentos)
// Header: Colombia Tech logo + "Sponsor Hub"
// Footer: sponsor user card

function Sidebar({ currentRoute, onNavigate, sponsor }) {
  const { Icons } = window;

  const mainNav = [
    { id: 'dashboard',  title: 'Dashboard',   icon: Icons.Dashboard },
    { id: 'entregables', title: 'Entregables', icon: Icons.Check },
    { id: 'reuniones',  title: 'Reuniones',   icon: Icons.CalendarDays },
    { id: 'calendario', title: 'Calendario',  icon: Icons.Calendar },
    { id: 'planes',     title: 'Mis Planes',  icon: Icons.Package },
    { id: 'documentos', title: 'Documentos',  icon: Icons.FileText },
  ];

  return (
    <aside style={styles.sidebar}>
      {/* Header */}
      <div style={styles.sidebarHeader}>
        <button style={styles.brand} onClick={() => onNavigate('dashboard')}>
          <div style={styles.brandLogo}>
            {/* Colombia Tech logo placeholder — 4 dots */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="6" cy="6" r="2.2" fill="#fff" />
              <circle cx="18" cy="6" r="2.2" fill="#fff" opacity="0.85" />
              <circle cx="6" cy="18" r="2.2" fill="#fff" opacity="0.65" />
              <circle cx="18" cy="18" r="2.2" fill="#fff" opacity="0.45" />
            </svg>
          </div>
          <div style={{ textAlign: 'left', lineHeight: 1.2 }}>
            <div style={styles.brandName}>Colombia Tech</div>
            <div style={styles.brandSub}>Sponsor Hub</div>
          </div>
        </button>
      </div>

      {/* Search */}
      <div style={styles.searchWrap}>
        <div style={styles.searchBox}>
          <Icons.Search size={13} style={{ opacity: 0.55 }} />
          <span style={styles.searchPlaceholder}>Buscar</span>
          <span style={styles.searchKbd}>⌘F</span>
        </div>
      </div>

      {/* Nav */}
      <nav style={styles.nav}>
        <div style={styles.navLabel}>MENÚ PRINCIPAL</div>
        {mainNav.map(item => {
          const active = currentRoute === item.id;
          const IconCmp = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              style={{
                ...styles.navItem,
                ...(active ? styles.navItemActive : {}),
              }}
              onMouseEnter={e => !active && (e.currentTarget.style.background = 'rgba(15,23,42,0.04)')}
              onMouseLeave={e => !active && (e.currentTarget.style.background = 'transparent')}
            >
              <IconCmp size={15} style={{ opacity: active ? 1 : 0.7 }} />
              <span>{item.title}</span>
            </button>
          );
        })}

        <div style={{ ...styles.navLabel, marginTop: 24 }}>CUENTA</div>
        <button style={styles.navItem} onMouseEnter={e => e.currentTarget.style.background = 'rgba(15,23,42,0.04)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
          <Icons.Settings size={15} style={{ opacity: 0.7 }} />
          <span>Configuración</span>
        </button>
        <button style={styles.navItem} onMouseEnter={e => e.currentTarget.style.background = 'rgba(15,23,42,0.04)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
          <Icons.Bell size={15} style={{ opacity: 0.7 }} />
          <span>Notificaciones</span>
          <span style={styles.navBadge}>3</span>
        </button>
      </nav>

      {/* Footer — user card */}
      <div style={styles.sidebarFooter}>
        <button style={styles.userCard}>
          <div style={styles.userAvatar}>{sponsor.logoInitials}</div>
          <div style={{ textAlign: 'left', lineHeight: 1.25, flex: 1, minWidth: 0 }}>
            <div style={styles.userName}>{sponsor.companyName}</div>
            <div style={styles.userEmail}>{sponsor.corporateEmail}</div>
          </div>
          <Icons.MoreHorizontal size={14} style={{ opacity: 0.5 }} />
        </button>
      </div>
    </aside>
  );
}

const styles = {
  sidebar: {
    width: 256,
    flexShrink: 0,
    borderRight: '1px solid var(--border)',
    background: 'var(--surface)',
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
  },
  sidebarHeader: {
    padding: '14px 14px 10px',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '6px 8px',
    borderRadius: 8,
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    width: '100%',
    transition: 'background .15s',
  },
  brandLogo: {
    width: 32,
    height: 32,
    borderRadius: 8,
    background: 'var(--ink)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  brandName: {
    fontSize: 13.5,
    fontWeight: 600,
    color: 'var(--ink)',
    letterSpacing: '-0.01em',
  },
  brandSub: {
    fontSize: 11.5,
    color: 'var(--muted)',
    fontWeight: 400,
  },
  searchWrap: {
    padding: '6px 14px 14px',
  },
  searchBox: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    height: 34,
    padding: '0 10px',
    borderRadius: 8,
    background: 'var(--surface-elev)',
    border: '1px solid var(--border)',
    cursor: 'text',
  },
  searchPlaceholder: {
    fontSize: 13,
    color: 'var(--muted)',
    flex: 1,
  },
  searchKbd: {
    fontSize: 11,
    color: 'var(--muted)',
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
    letterSpacing: '0.03em',
  },
  nav: {
    flex: 1,
    padding: '0 10px',
    overflowY: 'auto',
  },
  navLabel: {
    fontSize: 10.5,
    fontWeight: 600,
    color: 'var(--muted-strong)',
    letterSpacing: '0.08em',
    padding: '6px 8px 8px',
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    width: '100%',
    padding: '7px 10px',
    borderRadius: 7,
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    fontSize: 13.5,
    color: 'var(--ink-soft)',
    fontWeight: 450,
    textAlign: 'left',
    transition: 'background .12s, color .12s',
  },
  navItemActive: {
    background: 'var(--ink)',
    color: '#fff',
    fontWeight: 500,
  },
  navBadge: {
    marginLeft: 'auto',
    minWidth: 18,
    height: 18,
    padding: '0 6px',
    borderRadius: 10,
    background: 'var(--ink)',
    color: '#fff',
    fontSize: 10.5,
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sidebarFooter: {
    padding: 10,
    borderTop: '1px solid var(--border)',
  },
  userCard: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '8px 10px',
    width: '100%',
    borderRadius: 8,
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    transition: 'background .15s',
  },
  userAvatar: {
    width: 32,
    height: 32,
    borderRadius: 8,
    background: 'var(--ink)',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 12,
    fontWeight: 600,
    letterSpacing: '-0.02em',
    flexShrink: 0,
  },
  userName: {
    fontSize: 12.5,
    fontWeight: 600,
    color: 'var(--ink)',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  userEmail: {
    fontSize: 11,
    color: 'var(--muted)',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
};

window.Sidebar = Sidebar;
