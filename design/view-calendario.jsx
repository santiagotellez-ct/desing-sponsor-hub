// Calendario — event journey timeline with moments and mixed items
function CalendarioView({ sponsor }) {
  const { Icons, Card, Button, Badge, SectionHeader } = window;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28, paddingBottom: 40 }}>
      <SectionHeader
        title="Calendario del evento"
        subtitle="Visualiza la hoja de ruta general y ubica tus reuniones dentro del journey."
        actions={
          <>
            <Button variant="outline" size="md"><Icons.Download size={13} /> Exportar (.ics)</Button>
          </>
        }
      />

      {/* Event strip */}
      <Card style={{ padding: 24, display: 'grid', gridTemplateColumns: '1fr auto', gap: 20, alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Evento asignado</div>
          <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em', marginTop: 4, fontFamily: 'var(--font-display)' }}>
            {sponsor.event.title}
          </div>
          <div style={{ display: 'flex', gap: 18, marginTop: 10, fontSize: 13, color: 'var(--ink-soft)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Icons.CalendarDays size={13} style={{ opacity: 0.5 }} /> {sponsor.event.dates}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Icons.MapPin size={13} style={{ opacity: 0.5 }} /> {sponsor.event.location}</div>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Cuenta regresiva</div>
          <div style={{ fontSize: 32, fontWeight: 600, letterSpacing: '-0.04em', fontFamily: 'var(--font-display)', lineHeight: 1.1, marginTop: 4 }}>
            {sponsor.event.daysLeft} <span style={{ fontSize: 14, color: 'var(--muted)', fontWeight: 500, letterSpacing: 0 }}>días</span>
          </div>
        </div>
      </Card>

      {/* Journey timeline */}
      <div style={{ paddingLeft: 6, borderLeft: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 40, marginLeft: 12 }}>
        {sponsor.moments.map((m, idx) => {
          const completed = m.status === 'completed';
          const active = m.status === 'active';
          const locked = m.status === 'locked';

          return (
            <div key={m.id} style={{ position: 'relative', paddingLeft: 32 }}>
              {/* Node */}
              <div style={{
                position: 'absolute', left: -17, top: -2,
                width: 30, height: 30, borderRadius: '50%',
                background: completed ? 'var(--ink)' : active ? '#fff' : 'var(--surface-elev)',
                border: `1.5px solid ${completed ? 'var(--ink)' : active ? 'var(--ink)' : 'var(--border)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 0 4px var(--bg)',
                color: completed ? '#fff' : active ? 'var(--ink)' : 'var(--muted)',
              }}>
                {completed ? <Icons.Check size={14} /> : active ? <Icons.Sparkle size={13} /> : <Icons.Circle size={8} />}
              </div>

              {/* Moment header */}
              <div style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    Fase 0{idx + 1} · {m.subtitle}
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em', marginTop: 2, fontFamily: 'var(--font-display)', opacity: locked ? 0.6 : 1 }}>
                    {m.title}
                  </div>
                </div>
                {completed && <Badge tone="ink">Completada</Badge>}
                {active && <Badge tone="outline">En curso</Badge>}
              </div>

              {/* Items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, opacity: locked ? 0.6 : 1 }}>
                {m.items.map((item, i) => {
                  const isMeeting = item.type === 'meeting';
                  const isDone = isMeeting ? item.status === 'completed' : item.done;
                  return (
                    <div key={i} style={{
                      display: 'grid', gridTemplateColumns: '28px 1fr auto auto', alignItems: 'center', gap: 14,
                      padding: '12px 14px', borderRadius: 10,
                      background: 'var(--surface)', border: '1px solid var(--border)',
                      borderLeft: isMeeting ? '3px solid var(--ink)' : '1px solid var(--border)',
                      opacity: isDone ? 0.7 : 1,
                    }}>
                      <div style={{
                        width: 26, height: 26, borderRadius: 7,
                        background: isMeeting ? 'var(--chip-bg)' : 'var(--surface-elev)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'var(--ink)',
                      }}>
                        {isMeeting ? <Icons.Video size={13} /> : <Icons.CalendarDays size={13} />}
                      </div>
                      <div>
                        {isMeeting && (
                          <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', color: 'var(--muted-strong)', textTransform: 'uppercase', marginBottom: 2 }}>
                            Reunión B2B
                          </div>
                        )}
                        <div style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--ink)', textDecoration: isDone ? 'line-through' : 'none', textDecorationColor: 'var(--muted)' }}>
                          {item.title}
                        </div>
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}>
                        {item.date}
                      </div>
                      <div>
                        {isMeeting && item.status === 'completed' && <Badge tone="ink"><Icons.Check size={10} /></Badge>}
                        {isMeeting && item.status === 'scheduled' && <Badge tone="outline">Agendada</Badge>}
                        {isMeeting && item.status === 'pending' && <Badge tone="warn">Pendiente</Badge>}
                        {isMeeting && item.status === 'locked' && <Badge tone="muted"><Icons.Lock size={10} /></Badge>}
                        {!isMeeting && isDone && <Badge tone="success"><Icons.Check size={10} /> Hecho</Badge>}
                        {!isMeeting && !isDone && <Badge tone="muted">Próximo</Badge>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

window.CalendarioView = CalendarioView;
