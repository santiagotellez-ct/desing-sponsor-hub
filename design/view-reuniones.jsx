// Reuniones (meetings) — zigzag roadmap with scheduling
function ReunionesView({ sponsor }) {
  const { Icons, Card, Button, Badge, SectionHeader } = window;
  const [showCalendly, setShowCalendly] = React.useState(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28, paddingBottom: 40 }}>
      <SectionHeader
        title="Roadmap de sesiones"
        subtitle="Agenda y lleva el control de tus reuniones estratégicas con Colombia Tech."
        actions={
          <>
            <Button variant="outline" size="md"><Icons.Calendar size={13} /> Ver agenda</Button>
            <Button variant="primary" size="md"><Icons.Plus size={13} /> Agendar sesión</Button>
          </>
        }
      />

      <div style={{ position: 'relative', paddingTop: 8 }}>
        {/* Center spine */}
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', width: 1, background: 'var(--border)', transform: 'translateX(-0.5px)' }} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {sponsor.meetings.map((m, idx) => {
            const isLeft = idx % 2 === 0;
            const isCompleted = m.status === 'completed';
            const isScheduled = m.status === 'scheduled';
            const isActive = m.status === 'active';
            const isLocked = m.status === 'locked';

            return (
              <div key={m.id} style={{ display: 'grid', gridTemplateColumns: '1fr 40px 1fr', gap: 0, alignItems: 'flex-start' }}>
                {/* Left slot */}
                {isLeft ? (
                  <MeetingCard meeting={m} />
                ) : <div />}

                {/* Node */}
                <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 14 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: '50%',
                    background: isCompleted ? 'var(--ink)' : isActive || isScheduled ? '#fff' : 'var(--surface-elev)',
                    border: `1.5px solid ${isCompleted ? 'var(--ink)' : isActive || isScheduled ? 'var(--ink)' : 'var(--border)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: isCompleted ? '#fff' : isActive || isScheduled ? 'var(--ink)' : 'var(--muted)',
                    boxShadow: '0 0 0 5px var(--bg)',
                    zIndex: 1,
                  }}>
                    {isCompleted ? <Icons.Check size={15} /> :
                     isScheduled ? <Icons.Calendar size={14} /> :
                     isActive ? <Icons.Video size={14} /> :
                     <Icons.Lock size={12} />}
                  </div>
                </div>

                {/* Right slot */}
                {!isLeft ? (
                  <MeetingCard meeting={m} onSchedule={() => setShowCalendly(m)} />
                ) : <div />}
              </div>
            );
          })}
        </div>
      </div>

      {/* Schedule sheet */}
      {showCalendly && (
        <div onClick={() => setShowCalendly(null)} style={{
          position: 'absolute', inset: 0, background: 'rgba(15,23,42,0.35)',
          backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100,
        }}>
          <div onClick={e => e.stopPropagation()} style={{
            width: 560, background: 'var(--surface)', borderRadius: 14, padding: 0, overflow: 'hidden',
            border: '1px solid var(--border)', boxShadow: '0 24px 60px -12px rgba(15,23,42,0.25)',
          }}>
            <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.06em' }}>AGENDAR</div>
                <div style={{ fontSize: 16, fontWeight: 600, marginTop: 2, fontFamily: 'var(--font-display)' }}>{showCalendly.name}</div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setShowCalendly(null)}>Cerrar</Button>
            </div>
            <MiniCalendar />
          </div>
        </div>
      )}
    </div>
  );
}

function MeetingCard({ meeting, onSchedule }) {
  const { Icons, Card, Button, Badge } = window;
  const m = meeting;
  const isCompleted = m.status === 'completed';
  const isScheduled = m.status === 'scheduled';
  const isActive = m.status === 'active';
  const isLocked = m.status === 'locked';

  return (
    <Card style={{
      padding: 0, opacity: isLocked ? 0.55 : 1,
      margin: '0 12px', overflow: 'hidden',
    }}>
      <div style={{
        padding: '14px 18px', borderBottom: '1px solid var(--border)',
        background: 'var(--surface-elev)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12,
      }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: '0.08em', color: 'var(--muted-strong)', textTransform: 'uppercase' }}>
            Sesión 0{m.id}
          </div>
          <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em', marginTop: 3, fontFamily: 'var(--font-display)' }}>{m.name}</div>
          <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 5 }}>
            <Icons.CalendarDays size={11} /> {m.projectedMonth}
          </div>
        </div>
        <div>
          {isCompleted && <Badge tone="ink"><Icons.Check size={10} /> Completada</Badge>}
          {isScheduled && <Badge tone="outline">Agendada</Badge>}
          {isActive && <Badge tone="warn">Requiere acción</Badge>}
          {isLocked && <Badge tone="muted"><Icons.Lock size={10} /> Bloqueada</Badge>}
        </div>
      </div>

      <div style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <p style={{ fontSize: 12.5, color: 'var(--muted)', margin: 0, lineHeight: 1.5 }}>{m.notes}</p>

        {isScheduled && m.date && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: 12, borderRadius: 8, background: 'var(--surface-elev)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 12.5, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Icons.Calendar size={12} style={{ opacity: 0.6 }} />
              <span style={{ fontWeight: 500 }}>Martes, 28 de abril</span>
              <span style={{ color: 'var(--muted)' }}>· 10:30 AM</span>
            </div>
            <Button variant="primary" size="sm" style={{ width: '100%' }}>
              <Icons.Video size={12} /> Entrar a la videollamada
            </Button>
          </div>
        )}

        {isCompleted && (
          <div style={{ display: 'flex', gap: 6 }}>
            <Button size="sm" variant="outline"><Icons.FileText size={12} /> Notas</Button>
            <Button size="sm" variant="ghost">Ver grabación</Button>
          </div>
        )}

        {isActive && (
          <Button variant="primary" size="sm" onClick={onSchedule} style={{ width: '100%' }}>
            <Icons.Calendar size={12} /> Agendar ahora
          </Button>
        )}

        {isLocked && (
          <div style={{ fontSize: 12, color: 'var(--muted)', fontStyle: 'italic' }}>
            Se habilita al completar la sesión anterior.
          </div>
        )}
      </div>
    </Card>
  );
}

function MiniCalendar() {
  const { Icons, Button } = window;
  const [picked, setPicked] = React.useState(null);
  const days = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
  const dates = Array.from({ length: 35 }, (_, i) => i - 2);
  const today = 15;
  const slots = ['09:00', '10:30', '14:00', '15:30', '17:00'];
  const [pickedSlot, setPickedSlot] = React.useState(null);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 0 }}>
      <div style={{ padding: 20, borderRight: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ fontSize: 13, fontWeight: 600 }}>Abril 2026</div>
          <div style={{ display: 'flex', gap: 4 }}>
            <Button size="sm" variant="ghost" style={{ padding: 4, height: 26, width: 26 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6" /></svg>
            </Button>
            <Button size="sm" variant="ghost" style={{ padding: 4, height: 26, width: 26 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg>
            </Button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 2, marginBottom: 6 }}>
          {days.map(d => (
            <div key={d} style={{ fontSize: 10.5, color: 'var(--muted)', textAlign: 'center', padding: 4, fontWeight: 500 }}>{d}</div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 2 }}>
          {dates.map((d, i) => {
            const isPast = d < today || d < 1 || d > 30;
            const isToday = d === today;
            const isSelected = picked === d;
            const available = !isPast && !isToday && d >= 1 && d <= 30;
            return (
              <button key={i} disabled={isPast || isToday}
                onClick={() => setPicked(d)}
                style={{
                  aspectRatio: '1', border: 'none',
                  borderRadius: 6, cursor: available ? 'pointer' : 'default',
                  background: isSelected ? 'var(--ink)' : isToday ? 'var(--chip-bg)' : 'transparent',
                  color: isSelected ? '#fff' : isPast ? 'var(--muted)' : 'var(--ink)',
                  fontSize: 12, fontWeight: isToday || isSelected ? 600 : 450,
                  opacity: d < 1 || d > 30 ? 0 : 1,
                  transition: 'all .1s',
                }}>
                {d > 0 && d <= 30 ? d : ''}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ fontSize: 13, fontWeight: 600 }}>{picked ? `${picked} de abril` : 'Selecciona una fecha'}</div>
        <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: -6 }}>Zona horaria: Bogotá (GMT-5)</div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 6 }}>
          {slots.map(s => (
            <button key={s} disabled={!picked} onClick={() => setPickedSlot(s)}
              style={{
                padding: '9px 12px', borderRadius: 7, border: `1px solid ${pickedSlot === s ? 'var(--ink)' : 'var(--border)'}`,
                background: pickedSlot === s ? 'var(--ink)' : 'var(--surface)',
                color: pickedSlot === s ? '#fff' : 'var(--ink)',
                fontSize: 12.5, fontWeight: 500, textAlign: 'left',
                cursor: picked ? 'pointer' : 'not-allowed', opacity: picked ? 1 : 0.4,
                transition: 'all .1s', fontFamily: 'inherit',
              }}>
              {s}
            </button>
          ))}
        </div>
        <Button variant="primary" style={{ marginTop: 10 }} disabled={!picked || !pickedSlot}>
          Confirmar
        </Button>
      </div>
    </div>
  );
}

window.ReunionesView = ReunionesView;
