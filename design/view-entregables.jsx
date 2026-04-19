// Entregables (deliverables) — timeline with locked/active/completed blocks
function EntregablesView({ sponsor }) {
  const { Icons, Card, Button, Badge, SectionHeader, StatusPill } = window;
  const [openDeliverable, setOpenDeliverable] = React.useState(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28, paddingBottom: 40 }}>
      <SectionHeader
        title="Progreso y entregables"
        subtitle="Completa los requerimientos para desbloquear la ejecución de tus beneficios."
        actions={
          <>
            <Button variant="outline" size="md"><Icons.Download size={13} /> Exportar</Button>
            <Button variant="primary" size="md"><Icons.Plus size={13} /> Nuevo entregable</Button>
          </>
        }
      />

      {/* Summary strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        {[
          { label: 'Total', value: '6', hint: 'Entregables del plan' },
          { label: 'Completados', value: '2', hint: '33% del total' },
          { label: 'Pendientes', value: '2', hint: 'Requieren acción' },
          { label: 'Bloqueados', value: '2', hint: 'Se desbloquean en Mayo' },
        ].map(s => (
          <Card key={s.label} style={{ padding: 18 }}>
            <div style={{ fontSize: 11.5, color: 'var(--muted)', letterSpacing: '0.02em', marginBottom: 8 }}>{s.label}</div>
            <div style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-0.03em', fontFamily: 'var(--font-display)', color: 'var(--ink)', lineHeight: 1 }}>{s.value}</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 6 }}>{s.hint}</div>
          </Card>
        ))}
      </div>

      {/* Timeline */}
      <div style={{ paddingLeft: 6, borderLeft: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 28, marginLeft: 12 }}>
        {sponsor.benefits.map((benefit, idx) => {
          const completed = benefit.status === 'completed';
          const active = benefit.status === 'active';
          const locked = benefit.status === 'locked';

          return (
            <div key={benefit.id} style={{ position: 'relative', paddingLeft: 32 }}>
              {/* Timeline node */}
              <div style={{
                position: 'absolute', left: -17, top: 0,
                width: 30, height: 30, borderRadius: '50%',
                background: completed ? 'var(--ink)' : active ? '#fff' : 'var(--surface-elev)',
                border: `1.5px solid ${completed ? 'var(--ink)' : active ? 'var(--ink)' : 'var(--border)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 0 4px var(--bg)',
                color: completed ? '#fff' : active ? 'var(--ink)' : 'var(--muted)',
              }}>
                {completed ? <Icons.Check size={14} /> : active ? <Icons.Clock size={13} /> : <Icons.Lock size={11} />}
              </div>

              <Card style={{ opacity: locked ? 0.65 : 1, overflow: 'hidden' }}>
                {/* Header */}
                <div style={{
                  padding: '16px 20px', borderBottom: '1px solid var(--border)',
                  background: 'var(--surface-elev)',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                    <Icons.Layout size={15} style={{ opacity: 0.6, flexShrink: 0 }} />
                    <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em' }}>{benefit.name}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    {completed && <Badge tone="ink"><Icons.Check size={10} /> Completado</Badge>}
                    {active && <Badge tone="outline">En turno</Badge>}
                    {locked && <Badge tone="muted"><Icons.Lock size={10} /> Bloqueado</Badge>}
                  </div>
                </div>

                {/* Deliverables required */}
                {benefit.deliverables.length > 0 && (
                  <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 600, letterSpacing: '0.05em', color: 'var(--muted-strong)', textTransform: 'uppercase', marginBottom: 12 }}>
                      <Icons.Upload size={11} /> Material requerido
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {benefit.deliverables.map(d => {
                        const typeIcons = { document: Icons.FileText, image: Icons.Image, text: Icons.FileText, link: Icons.Link };
                        const TypeIcon = typeIcons[d.type] || Icons.FileText;
                        const isCompleted = d.status === 'completed';
                        const isPending = d.status === 'pending';
                        const isLocked = d.status === 'locked';

                        return (
                          <div key={d.id} style={{
                            display: 'grid', gridTemplateColumns: '26px 1fr auto auto', alignItems: 'center', gap: 14,
                            padding: '10px 12px', borderRadius: 8,
                            background: 'var(--surface)',
                            border: '1px solid var(--border)',
                          }}>
                            <div style={{
                              width: 24, height: 24, borderRadius: 6, background: 'var(--chip-bg)',
                              display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted-strong)',
                            }}>
                              <TypeIcon size={13} />
                            </div>
                            <div>
                              <div style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--ink)' }}>{d.name}</div>
                              <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 1, fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}>
                                Vence {d.dueDate}
                              </div>
                            </div>
                            <div>
                              {isCompleted && <Badge tone="success"><Icons.Check size={10} /> Enviado</Badge>}
                              {isPending && <Badge tone="warn">Pendiente</Badge>}
                              {isLocked && <Badge tone="muted">Bloqueado</Badge>}
                            </div>
                            <div>
                              {isPending && <Button size="sm" variant="primary" onClick={() => setOpenDeliverable(d)}>Enviar</Button>}
                              {isCompleted && <Button size="sm" variant="outline"><Icons.Eye size={12} /> Ver</Button>}
                              {isLocked && <Button size="sm" variant="outline" disabled><Icons.Lock size={11} /></Button>}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Progress items */}
                {benefit.items.length > 0 && (
                  <div style={{ padding: '18px 20px' }}>
                    <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.05em', color: 'var(--muted-strong)', textTransform: 'uppercase', marginBottom: 12 }}>
                      Progreso de beneficios ({benefit.items.filter(i => i.status === 'completed').length}/{benefit.items.length})
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {benefit.items.map((item, i) => (
                        <div key={i} style={{
                          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                          padding: '10px 12px', borderRadius: 7, border: '1px solid var(--border)', background: 'var(--surface)',
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <div style={{
                              width: 16, height: 16, borderRadius: '50%',
                              border: item.status === 'completed' ? 'none' : '1.5px solid var(--border-strong)',
                              background: item.status === 'completed' ? 'var(--ink)' : 'transparent',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                              {item.status === 'completed' && <Icons.Check size={10} style={{ color: '#fff' }} />}
                            </div>
                            <span style={{ fontSize: 13, fontWeight: 450, color: 'var(--ink)' }}>{item.name}</span>
                          </div>
                          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                            {item.hasEvidence && (
                              <Button size="sm" variant="ghost">
                                <Icons.Eye size={11} /> Evidencia
                              </Button>
                            )}
                            <StatusPill status={item.status} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </Card>
            </div>
          );
        })}
      </div>

      {/* Upload dialog (mock) */}
      {openDeliverable && (
        <div onClick={() => setOpenDeliverable(null)} style={{
          position: 'absolute', inset: 0, background: 'rgba(15,23,42,0.35)',
          backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 100,
        }}>
          <div onClick={e => e.stopPropagation()} style={{
            width: 480, background: 'var(--surface)', borderRadius: 14, padding: 24,
            border: '1px solid var(--border)',
            boxShadow: '0 24px 60px -12px rgba(15,23,42,0.25)',
          }}>
            <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: '-0.015em', fontFamily: 'var(--font-display)' }}>Enviar entregable</div>
            <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4, marginBottom: 20 }}>{openDeliverable.name}</div>

            <div style={{
              border: '1.5px dashed var(--border-strong)', borderRadius: 10, padding: 28,
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
              background: 'var(--surface-elev)',
            }}>
              <Icons.Upload size={22} style={{ color: 'var(--muted)' }} />
              <div style={{ fontSize: 13, fontWeight: 500 }}>Arrastra tu archivo aquí</div>
              <div style={{ fontSize: 12, color: 'var(--muted)' }}>o <span style={{ color: 'var(--ink)', fontWeight: 500, cursor: 'pointer' }}>selecciona de tu equipo</span></div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>PDF, PNG, JPG hasta 25 MB</div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 20 }}>
              <Button variant="ghost" onClick={() => setOpenDeliverable(null)}>Cancelar</Button>
              <Button variant="primary">Enviar entregable</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

window.EntregablesView = EntregablesView;
