// Documentos — grid of document cards
function DocumentosView({ sponsor }) {
  const { Icons, Card, Button, Badge, SectionHeader } = window;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, paddingBottom: 40 }}>
      <SectionHeader
        title="Documentos administrativos"
        subtitle="Visualiza y descarga los archivos oficiales de tu patrocinio."
        actions={
          <>
            <Button variant="outline" size="md"><Icons.Upload size={13} /> Solicitar archivo</Button>
          </>
        }
      />

      {/* Filter bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ display: 'flex', gap: 4, padding: 3, background: 'var(--surface-elev)', border: '1px solid var(--border)', borderRadius: 8 }}>
          {['Todos', 'Contratos', 'Facturas', 'Brand', 'Operativo'].map((t, i) => (
            <button key={t} style={{
              height: 28, padding: '0 12px', borderRadius: 6,
              background: i === 0 ? 'var(--surface)' : 'transparent',
              border: 'none', fontSize: 12.5, fontWeight: 500,
              color: i === 0 ? 'var(--ink)' : 'var(--muted)',
              cursor: 'pointer', fontFamily: 'inherit',
              boxShadow: i === 0 ? '0 1px 2px rgba(0,0,0,0.05)' : 'none',
            }}>{t}</button>
          ))}
        </div>
        <div style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--muted)' }}>
          {sponsor.documents.length} archivos · 16.8 MB
        </div>
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {sponsor.documents.map(doc => (
          <Card hover key={doc.id} style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              {/* File icon */}
              <div style={{
                width: 44, height: 54, borderRadius: 6,
                background: 'var(--surface-elev)', border: '1px solid var(--border)',
                position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end',
                paddingBottom: 6,
              }}>
                {/* Folded corner */}
                <div style={{
                  position: 'absolute', top: 0, right: 0,
                  width: 12, height: 12,
                  background: 'var(--chip-bg)',
                  clipPath: 'polygon(0 0, 100% 100%, 100% 0)',
                  borderBottomLeftRadius: 2,
                }} />
                <div style={{
                  fontSize: 9, fontWeight: 700, letterSpacing: '0.02em',
                  color: '#fff', background: 'var(--ink)',
                  padding: '2px 6px', borderRadius: 2,
                }}>PDF</div>
              </div>
              <Button size="sm" variant="ghost" style={{ padding: 4, height: 28, width: 28 }}>
                <Icons.MoreHorizontal size={14} />
              </Button>
            </div>

            <div>
              <div style={{ fontSize: 13.5, fontWeight: 600, letterSpacing: '-0.005em', lineHeight: 1.35, color: 'var(--ink)' }}>
                {doc.name}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 4, display: 'flex', gap: 8 }}>
                <span>{doc.size}</span>
                <span>·</span>
                <span>{doc.date}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 6, marginTop: 2 }}>
              <Button size="sm" variant="outline" style={{ flex: 1 }}>
                <Icons.Eye size={12} /> Ver
              </Button>
              <Button size="sm" variant="ghost">
                <Icons.Download size={12} />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

window.DocumentosView = DocumentosView;
