const RECS = [
  {
    art: 'art-forest',
    tag: 'Wellness · Half day',
    title: 'A four-hour forest bathing walk at Kifune',
    loc: 'Kyoto · Saturday morning',
    why: 'From your wellness goals — a slow Saturday before you fly',
  },
  {
    art: 'art-counter',
    tag: 'Dining · Ten seats',
    title: "Chef's counter at Cenci, a single held table",
    loc: 'Okazaki · Wednesday 19:00',
    why: 'Because you loved Sazenka — same lineage, quieter room',
  },
  {
    art: 'art-museum',
    tag: 'Culture · By invitation',
    title: 'A private morning at the Miho Museum, before opening',
    loc: 'Shigaraki · Friday 08:00',
    why: 'Available inside your travel window — arranged with the curator',
  },
]

export default function Recommended() {
  return (
    <section id="recommended" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>Recommended for you.</h2>
          <div className="side">
            A handful of ideas, each with the reason it was chosen. If a recommendation
            doesn't fit, decline it — Aurora learns from that too.
          </div>
        </div>

        <div className="rec-grid">
          {RECS.map((r) => (
            <article className="rec-tile" key={r.title}>
              <div className={`rec-art ${r.art}`}>
                <button className="rec-tile-save" aria-label="Save">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 3h12v18l-6-4-6 4z"/></svg>
                </button>
              </div>
              <div className="rec-tile-body">
                <div className="rec-tile-tag">{r.tag}</div>
                <h4 className="rec-tile-title">{r.title}</h4>
                <div className="rec-tile-loc">{r.loc}</div>
                <div className="rec-tile-why"><span className="r-dot" />{r.why}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
