export default function CTA() {
  return (
    <section id="apply" className="cta-section">
      <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
        <h2>What will Aurora discover for you today?</h2>
        <div className="sub">
          <span className="setup" style={{ fontSize: 13, color: 'var(--ink-dim)' }}>1-min setup · By invitation</span>
          <a href="#" className="btn-primary">Request access</a>
        </div>
      </div>
      <div className="cta-ghost-word">Aurora</div>
    </section>
  )
}
