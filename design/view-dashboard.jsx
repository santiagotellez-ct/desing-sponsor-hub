// Dashboard view — overview with 4 KPI cards + detailed next meeting
function DashboardView({ sponsor, onNavigate }) {
  const { Icons, Card, Button, Badge } = window;
  const firstName = sponsor.contactName;
  const pct = sponsor.execution.percentage;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28, paddingBottom: 40 }}>
      {/* Greeting */}
      <div>
        <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 6, letterSpacing: '-0.005em' }}>
          Martes, 19 de abril
        </div>
        <h1 style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-0.03em', margin: 0, fontFamily: 'var(--font-display)' }}>
          Hola {firstName}, <span style={{ color: 'var(--muted)' }}>{sponsor.companyName}</span>
        </h1>
        <p style={{ color: 'var(--muted)', marginTop: 8, fontSize: 14, margin: '8px 0 0', maxWidth: 560 }}>
          Tu patrocinio en <strong style={{ color: 'var(--ink-soft)', fontWeight: 500 }}>{sponsor.event.title}</strong> avanza según el plan. Aquí está el resumen.
        </p>
      </div>

      {/* KPI row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        {/* Event */}
        <Card style={{ padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 168 }}>
          <div>
            <div style={kpiLabel}>
              <Icons.CalendarDays size={13} style={{ opacity: 0.6 }} />
              Evento asignado
            </div>
            <div style={kpiValue}>{sponsor.event.title}</div>
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--ink-soft)', fontWeight: 500 }}>
              <Icons.Hourglass size={13} />
              Faltan {sponsor.event.daysLeft} días
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 3 }}>{sponsor.event.dates}</div>
          </div>
        </Card>

        {/* Plan */}
        <Card style={{ padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 168 }}>
          <div>
            <div style={kpiLabel}>
              <Icons.Star size={13} style={{ opacity: 0.6 }} />
              Plan activo
            </div>
            <div style={{ ...kpiValue, textTransform: 'uppercase', letterSpacing: '-0.01em' }}>{sponsor.plan.name}</div>
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--ink-soft)', fontWeight: 500 }}>
              <Icons.Package size={13} />
              12 beneficios activos
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 3 }}>{sponsor.plan.tagline}</div>
          </div>
        </Card>

        {/* Execution */}
        <Card style={{ padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 168 }}>
          <div>
            <div style={{ ...kpiLabel, justifyContent: 'space-between' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Icons.Target size={13} style={{ opacity: 0.6 }} />
                Ejecución
              </span>
              <span style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}>
                {sponsor.execution.completed}/{sponsor.execution.total}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 3, marginTop: 6 }}>
              <div style={{ fontSize: 32, fontWeight: 600, letterSpacing: '-0.04em', color: 'var(--ink)', fontFamily: 'var(--font-display)' }}>{pct}</div>
              <div style={{ fontSize: 16, color: 'var(--muted)', fontWeight: 500 }}>%</div>
            </div>
            <div style={{ display: 'flex', gap: 2, height: 5, marginTop: 10 }}>
              {Array.from({ length: 24 }).map((_, i) => (
                <div key={i} style={{
                  flex: 1, borderRadius: 1.5,
                  background: i < Math.round((pct / 100) * 24) ? 'var(--ink)' : 'var(--chip-bg)',
                }} />
              ))}
            </div>
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>10 beneficios restantes</div>
        </Card>

        {/* Next meeting — clickable */}
        <Card hover onClick={() => onNavigate('reuniones')} style={{ padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 168, position: 'relative' }}>
          <div>
            <div style={{ ...kpiLabel, justifyContent: 'space-between' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Icons.Video size={13} style={{ opacity: 0.6 }} />
                Próxima reunión
              </span>
              <Icons.ArrowUpRight size={14} style={{ opacity: 0.4 }} />
            </div>
            <div style={{ ...kpiValue, fontSize: 16, lineHeight: 1.3 }}>{sponsor.nextMeeting.name}</div>
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--ink-soft)', fontWeight: 500 }}>
              <Icons.Clock size={13} />
              {sponsor.nextMeeting.weekday} 28 abr · {sponsor.nextMeeting.time}
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 3 }}>Con {sponsor.nextMeeting.host}</div>
          </div>
        </Card>
      </div>

      {/* Two-column: journey snapshot + activity */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14 }}>
        {/* Journey snapshot */}
        <Card style={{ padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--ink)', letterSpacing: '-0.01em' }}>Hoja de ruta del patrocinio</div>
              <div style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 2 }}>4 fases · Estás en Activación</div>
            </div>
            <Button size="sm" variant="ghost" onClick={() => onNavigate('calendario')}>
              Ver completo <Icons.ArrowRight size={12} />
            </Button>
          </div>

          {/* Horizontal journey */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, position: 'relative' }}>
            <div style={{ position: 'absolute', top: 11, left: '12.5%', right: '12.5%', height: 1, background: 'var(--border)' }} />
            {sponsor.moments.map((m, idx) => {
              const colors = {
                completed: { dot: 'var(--ink)', ring: 'var(--ink)' },
                active:    { dot: '#fff', ring: 'var(--ink)' },
                pending:   { dot: 'var(--surface-elev)', ring: 'var(--border-strong)' },
                locked:    { dot: 'var(--surface-elev)', ring: 'var(--border)' },
              }[m.status];
              return (
                <div key={m.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative', zIndex: 1 }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: '50%',
                    background: colors.dot, border: `1.5px solid ${colors.ring}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: 10,
                  }}>
                    {m.status === 'completed' && <Icons.Check size={11} style={{ color: '#fff' }} />}
                    {m.status === 'active' && <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--ink)' }} />}
                  </div>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: m.status === 'locked' ? 'var(--muted)' : 'var(--ink)', letterSpacing: '-0.005em' }}>{m.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{m.subtitle}</div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Next meeting detail */}
        <Card hover onClick={() => onNavigate('reuniones')} style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em' }}>Próxima sesión</div>
            <Badge tone="outline"><Icons.Video size={11} /> Videollamada</Badge>
          </div>
          <div>
            <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>En 9 días</div>
            <div style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.02em', fontFamily: 'var(--font-display)', lineHeight: 1.25 }}>
              {sponsor.nextMeeting.name}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '14px 14px', background: 'var(--surface-elev)', borderRadius: 8, fontSize: 13 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Icons.Calendar size={13} style={{ opacity: 0.6 }} />
              <span>{sponsor.nextMeeting.weekday}, 28 de abril</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Icons.Clock size={13} style={{ opacity: 0.6 }} />
              <span>{sponsor.nextMeeting.time} · 45 min</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Icons.Users size={13} style={{ opacity: 0.6 }} />
              <span>Con {sponsor.nextMeeting.host}</span>
            </div>
          </div>
          <Button variant="primary" size="md" style={{ width: '100%' }} onClick={(e) => { e.stopPropagation(); window.open('#', '_blank'); }}>
            <Icons.Video size={14} /> Entrar a la reunión
          </Button>
        </Card>
      </div>

      {/* Recent deliverables summary */}
      <Card style={{ padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em' }}>Entregables en curso</div>
            <div style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 2 }}>Material pendiente para mantener el ritmo</div>
          </div>
          <Button size="sm" variant="ghost" onClick={() => onNavigate('entregables')}>
            Ver todos <Icons.ArrowRight size={12} />
          </Button>
        </div>
        <div style={{ display: 'grid', gap: 8 }}>
          {[
            { name: 'Piezas gráficas campaña', due: '30 Abr', type: 'Imágenes', status: 'in_progress' },
            { name: 'Link a video testimonio', due: '05 May', type: 'Enlace', status: 'not_started' },
            { name: 'Artes para stand', due: '10 May', type: 'Imágenes', status: 'locked' },
          ].map((d, i) => (
            <div key={i} style={{
              display: 'grid', gridTemplateColumns: '24px 1fr auto auto auto', alignItems: 'center', gap: 14,
              padding: '12px 14px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8,
            }}>
              <div style={{
                width: 22, height: 22, borderRadius: 6, background: 'var(--chip-bg)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted-strong)',
              }}>
                {d.type === 'Imágenes' ? <Icons.Image size={12} /> : <Icons.Link size={12} />}
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--ink)' }}>{d.name}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)' }}>{d.type}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}>Vence {d.due}</div>
              <window.StatusPill status={d.status} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

const kpiLabel = {
  display: 'flex', alignItems: 'center', gap: 6,
  fontSize: 12, color: 'var(--muted)', fontWeight: 500,
  marginBottom: 10,
};
const kpiValue = {
  fontSize: 20, fontWeight: 600, letterSpacing: '-0.025em',
  color: 'var(--ink)', lineHeight: 1.2,
  fontFamily: 'var(--font-display)',
  overflow: 'hidden', textOverflow: 'ellipsis',
  display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
};

window.DashboardView = DashboardView;
