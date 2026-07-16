const GUIDES = [
  { title: 'The Tokyo Guide',           kind: 'City · 84 places',       art: 'art-tokyo' },
  { title: 'Hidden Restaurants',        kind: 'Dining · 42 tables',     art: 'art-dining' },
  { title: 'Wellness Retreats · 2027',  kind: 'Wellness · 18 stays',    art: 'art-wellness' },
  { title: 'Books Founders Loved',      kind: 'Culture · 36 titles',    art: 'art-books' },
  { title: 'Creative Inspiration',      kind: 'Culture · 22 rooms',     art: 'art-culture' },
  { title: 'The Longevity Weeks',       kind: 'Longevity · 9 clinics',  art: 'art-longevity' },
]

export default function Editorials() {
  return (
    <section id="guides" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>Editorials, curated by the studio.</h2>
          <div className="side">
            Beyond the domains — themed collections built by the Aurora studio and refreshed
            each season. Enter one and Aurora tunes the rest of your week around it.
          </div>
        </div>
      </div>

      <div className="editorials-carousel-container">
        <div className="editorials-track">
          {[...GUIDES, ...GUIDES].map((g, index) => (
            <a key={`${g.title}-${index}`} className="editorial-card" href="#">
              <div className={`ed-card-art ${g.art}`}>
                <div className="ed-card-overlay">
                  <div className="ed-card-kind">{g.kind}</div>
                  <h4 className="ed-card-title">{g.title}</h4>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
