// Shared UI primitives — Badge, Button, Card, etc.

function Badge({ tone = 'neutral', children, style }) {
  const tones = {
    neutral: { bg: 'var(--chip-bg)', color: 'var(--ink-soft)', border: 'var(--border)' },
    ink:     { bg: 'var(--ink)', color: '#fff', border: 'transparent' },
    outline: { bg: 'transparent', color: 'var(--ink-soft)', border: 'var(--border)' },
    success: { bg: '#ecfdf5', color: '#065f46', border: '#a7f3d0' },
    warn:    { bg: '#fffbeb', color: '#92400e', border: '#fde68a' },
    info:    { bg: '#eff6ff', color: '#1e40af', border: '#bfdbfe' },
    muted:   { bg: 'var(--surface-elev)', color: 'var(--muted)', border: 'var(--border)' },
  };
  const t = tones[tone] || tones.neutral;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '2px 8px', borderRadius: 6,
      fontSize: 11, fontWeight: 500, letterSpacing: '-0.005em',
      background: t.bg, color: t.color, border: `1px solid ${t.border}`,
      whiteSpace: 'nowrap', lineHeight: 1.5,
      ...style,
    }}>{children}</span>
  );
}

function Button({ variant = 'secondary', size = 'md', children, onClick, disabled, style, ...rest }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
    fontWeight: 500, borderRadius: 7, cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all .15s', border: '1px solid transparent', fontFamily: 'inherit',
    letterSpacing: '-0.005em', opacity: disabled ? 0.5 : 1,
  };
  const sizes = {
    sm: { height: 28, padding: '0 10px', fontSize: 12.5 },
    md: { height: 34, padding: '0 14px', fontSize: 13 },
    lg: { height: 40, padding: '0 18px', fontSize: 14 },
  };
  const variants = {
    primary:   { background: 'var(--ink)', color: '#fff', borderColor: 'var(--ink)' },
    secondary: { background: 'var(--surface)', color: 'var(--ink)', borderColor: 'var(--border)' },
    ghost:     { background: 'transparent', color: 'var(--ink-soft)', borderColor: 'transparent' },
    outline:   { background: 'transparent', color: 'var(--ink)', borderColor: 'var(--border)' },
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{ ...base, ...sizes[size], ...variants[variant], ...style }}
      onMouseEnter={e => {
        if (disabled) return;
        if (variant === 'primary') e.currentTarget.style.background = '#000';
        else if (variant === 'secondary' || variant === 'outline') e.currentTarget.style.background = 'var(--surface-elev)';
        else if (variant === 'ghost') e.currentTarget.style.background = 'rgba(15,23,42,0.05)';
      }}
      onMouseLeave={e => {
        if (disabled) return;
        e.currentTarget.style.background = variants[variant].background;
      }}
      {...rest}
    >{children}</button>
  );
}

function Card({ children, style, hover, onClick }) {
  const [h, setH] = React.useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => hover && setH(true)}
      onMouseLeave={() => hover && setH(false)}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 12,
        transition: 'border-color .18s, box-shadow .18s, transform .18s',
        cursor: onClick ? 'pointer' : 'default',
        boxShadow: h ? '0 4px 18px -6px rgba(15,23,42,0.1)' : '0 1px 0 rgba(15,23,42,0.02)',
        borderColor: h ? 'var(--border-strong)' : 'var(--border)',
        ...style,
      }}
    >{children}</div>
  );
}

function SectionHeader({ title, subtitle, actions }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 24, marginBottom: 32 }}>
      <div>
        <h1 style={{ fontSize: 26, fontWeight: 600, color: 'var(--ink)', letterSpacing: '-0.025em', margin: 0, fontFamily: 'var(--font-display)' }}>{title}</h1>
        {subtitle && <p style={{ color: 'var(--muted)', marginTop: 6, fontSize: 14, margin: '6px 0 0' }}>{subtitle}</p>}
      </div>
      {actions && <div style={{ display: 'flex', gap: 8 }}>{actions}</div>}
    </div>
  );
}

function Dot({ color = 'var(--muted)', size = 6 }) {
  return <span style={{ display: 'inline-block', width: size, height: size, borderRadius: '50%', background: color }} />;
}

function StatusPill({ status }) {
  const map = {
    completed: { tone: 'ink',     label: 'Completado' },
    active:    { tone: 'outline', label: 'En turno' },
    scheduled: { tone: 'outline', label: 'Agendada' },
    pending:   { tone: 'warn',    label: 'Pendiente' },
    locked:    { tone: 'muted',   label: 'Bloqueado' },
    in_progress:{ tone: 'warn',   label: 'En progreso' },
    not_started:{ tone: 'muted',  label: 'No iniciado' },
  };
  const m = map[status] || map.pending;
  return <Badge tone={m.tone}>{m.label}</Badge>;
}

Object.assign(window, { Badge, Button, Card, SectionHeader, Dot, StatusPill });
