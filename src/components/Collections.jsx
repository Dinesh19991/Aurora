const COLLECTIONS = [
  { key: 'travel',      title: 'Travel',      count: 148, teaser: 'Quiet rooms, private villas, off-season shores.', art: 'art-travel' },
  { key: 'dining',      title: 'Dining',      count: 92,  teaser: "Chef's counters, small rooms, tables held for members.", art: 'art-dining' },
  { key: 'wellness',    title: 'Wellness',    count: 64,  teaser: 'Recovery, breathwork, and the practitioners who travel.', art: 'art-wellness' },
  { key: 'experiences', title: 'Experiences', count: 41,  teaser: 'Mornings at closed museums, dawn on quiet mountains.', art: 'art-experiences' },
  { key: 'culture',     title: 'Culture',     count: 57,  teaser: 'Rooms and rehearsals not on any calendar you can see.', art: 'art-culture' },
  { key: 'longevity',   title: 'Longevity',   count: 33,  teaser: 'Clinics, protocols, and the weeks worth building around.', art: 'art-longevity' },
]

export default function Collections() {
  return (
    <section id="collections" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>Six domains. One considered life.</h2>
          <div className="side">
            Every collection is curated by the Aurora studio and updated weekly. Tap into any
            one to see what's open to you this month.
          </div>
        </div>
      </div>

      <div className="collections-carousel-container">
        <div className="collections-track">
          {/* Render double set of collections for infinite seamless scroll */}
          {[...COLLECTIONS, ...COLLECTIONS].map((c, index) => (
            <a key={`${c.key}-${index}`} className="collection-card" href="#">
              <div className={`col-card-visual ${c.art}`}>
                <span className="col-card-count">{c.count} curated</span>
                <div className="col-card-overlay">
                  <h4 className="col-card-title">{c.title}</h4>
                  <p className="col-card-teaser">{c.teaser}</p>
                  <span className="col-card-cta">Explore <span className="col-arrow">→</span></span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
