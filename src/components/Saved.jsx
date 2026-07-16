const FOLDERS = [
  { name: 'Japan · 2027',     count: 12, art: 'art-onsen' },
  { name: 'Weekend Ideas',    count: 7,  art: 'art-forest' },
  { name: 'Birthday · Amara', count: 4,  art: 'art-culture' },
  { name: 'Date Nights',      count: 9,  art: 'art-counter' },
  { name: 'Health Goals',     count: 6,  art: 'art-wellness' },
]

export default function Saved() {
  return (
    <section id="saved" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>Organize what you love into quiet folders.</h2>
          <div className="side">
            Save any inspiration into a folder — a trip, a birthday, a health week —
            and Aurora will keep filling it out with things that fit.
          </div>
        </div>

        <div className="saved-grid">
          {FOLDERS.map((f) => (
            <a key={f.name} className="saved-folder" href="#">
              <div className={`saved-cover ${f.art}`}>
                <div className="saved-cover-hi" />
                <div className="saved-cover-lo" />
              </div>
              <div className="saved-meta">
                <div className="saved-name">{f.name}</div>
                <div className="saved-count">{f.count} saved</div>
              </div>
            </a>
          ))}

          <a href="#" className="saved-new">
            <span className="saved-plus">+</span>
            <span>New folder</span>
          </a>
        </div>
      </div>
    </section>
  )
}
