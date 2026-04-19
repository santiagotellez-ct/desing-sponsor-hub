// Mis Planes — grid of events + detail view
function PlanesView({ sponsor }) {
  const { Icons, Card, Button, Badge, SectionHeader } = window;
  const [selected, setSelected] = React.useState(null);

  if (selected) {
    return <PlanDetail plan={selected} sponsor={sponsor} onBack={() => setSelected(null)} />;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28, paddingBottom: 40 }}>
      <SectionHeader
        title="Mis planes"
        subtitle="Selecciona un evento para ver los beneficios detallados de tu plan de patrocinio."
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {sponsor.plans.map(plan => (
          <Card hover key={plan.id} onClick={() => setSelected(plan)} style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            {/* Cover */}
            <div style={{
              height: 140, position: 'relative',
              background: plan.swatch,
              display: 'flex', alignItems: 'flex-end', padding: 16,
            }}>
              {/* subtle noise/overlay */}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.3), transparent 60%)' }} />

              {plan.isCurrent && (
                <Badge tone="ink" style={{ position: 'absolute', top: 12, left: 12, background: 'rgba(255,255,255,0.95)', color: 'var(--ink)' }}>
                  <Dot color="#10b981" /> Activo
                </Badge>
              )}

              <div style={{ position: 'relative', color: '#fff', zIndex: 1 }}>
                <div style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.8 }}>Plan {plan.planName}</div>
              </div>
            </div>

            {/* Body */}
            <div style={{ padding: 18, flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <div style={{ fontSize: 15.5, fontWeight: 600, letterSpacing: '-0.015em', lineHeight: 1.3, fontFamily: 'var(--font-display)' }}>
                  {plan.eventTitle}
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 4 }}>{plan.dates}</div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, color: 'var(--muted)' }}>
                <span>{plan.benefitCount} beneficios</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--ink)', fontWeight: 500 }}>
                  Ver plan <Icons.ArrowRight size={12} />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Dot({ color, size = 6 }) {
  return <span style={{ display: 'inline-block', width: size, height: size, borderRadius: '50%', background: color, marginRight: 4 }} />;
}

function PlanDetail({ plan, sponsor, onBack }) {
  const { Icons, Card, Button, Badge } = window;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, paddingBottom: 40 }}>
      <Button variant="ghost" size="sm" onClick={onBack} style={{ alignSelf: 'flex-start', marginLeft: -6 }}>
        <Icons.ArrowLeft size={13} /> Volver a mis planes
      </Button>

      {/* Hero */}
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ height: 180, background: plan.swatch, position: 'relative' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.4), transparent 60%)' }} />
          <div style={{ position: 'absolute', bottom: 20, left: 24, color: '#fff' }}>
            <div style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.8 }}>Plan {plan.planName}</div>
            <div style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-0.025em', fontFamily: 'var(--font-display)', marginTop: 4 }}>
              {plan.eventTitle}
            </div>
          </div>
          {plan.isCurrent && (
            <Badge tone="ink" style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(255,255,255,0.95)', color: 'var(--ink)' }}>
              <Dot color="#10b981" /> Evento activo
            </Badge>
          )}
        </div>
      </Card>

      {/* Meta */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {[
          { label: 'Fechas', value: plan.dates, icon: Icons.CalendarDays },
          { label: 'Inversión', value: 'COP 85.000.000', icon: Icons.Star },
          { label: 'Beneficios', value: `${plan.benefitCount} categorías`, icon: Icons.Package },
        ].map(s => {
          const I = s.icon;
          return (
            <Card key={s.label} style={{ padding: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: 'var(--muted)', marginBottom: 8 }}>
                <I size={12} /> {s.label}
              </div>
              <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em' }}>{s.value}</div>
            </Card>
          );
        })}
      </div>

      {/* Benefits grid */}
      <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em', marginTop: 4 }}>Beneficios incluidos</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
        {sponsor.benefits.map(b => (
          <Card key={b.id} style={{ padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: '-0.01em' }}>{b.name}</div>
              <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}>
                {b.items.filter(i => i.status === 'completed').length}/{b.items.length}
              </div>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {b.items.map((item, i) => (
                <li key={i} style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13, color: 'var(--ink-soft)' }}>
                  <Icons.Check size={13} style={{ color: item.status === 'completed' ? 'var(--ink)' : 'var(--muted)', opacity: item.status === 'completed' ? 1 : 0.4 }} />
                  <span style={{ textDecoration: item.status === 'completed' ? 'none' : 'none' }}>{item.name}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}

window.PlanesView = PlanesView;
