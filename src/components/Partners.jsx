const PARTNERS = [
  { label: 'Aman', className: 'serif' },
  { label: 'Six Senses', className: '' },
  { label: 'Noma', className: 'italic' },
  { label: 'Hoshinoya', className: 'serif' },
  { label: 'Equinox', className: '' },
  { label: 'Lanserhof', className: 'italic' },
  { label: 'Soho House', className: '' },
  { label: 'Coming soon', className: 'soon' },
]

export default function Partners() {
  return (
    <section id="partners" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>The finest rooms, tables, and practitioners — one ask away.</h2>
          <div className="side">
            Reserve from any Aurora curator by asking directly. New properties and private tables
            open to members each month.
            <a href="#apply" className="btn-primary" style={{ marginTop: 4 }}>Request access</a>
          </div>
        </div>
        <div className="partners">
          {PARTNERS.map((p) => (
            <div key={p.label} className={`partner ${p.className}`}>{p.label}</div>
          ))}
        </div>
      </div>
    </section>
  )
}
