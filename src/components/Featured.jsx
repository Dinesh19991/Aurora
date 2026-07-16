import OMark from './OMark.jsx'

export default function Featured() {
  return (
    <section id="featured" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>Today's inspiration, chosen for you.</h2>
          <div className="side">
            One considered suggestion each morning — timed to your calendar,
            weighted by what you've saved and where you're headed next.
          </div>
        </div>

        <article className="featured-card">
          <div className="featured-art">
            <img
              className="featured-photo"
              src="https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1600&q=80"
              alt="A ryokan in Arashiyama at dawn"
              loading="lazy"
            />
            <div className="featured-scrim" />
            <div className="featured-caption">
              <div className="featured-tag">Ryokan · Private onsen</div>
              <h3 className="featured-title">A single night at Hoshinoya, above the Ōi river.</h3>
              <div className="featured-loc">Arashiyama, Kyoto · August 3</div>
            </div>
          </div>

          <aside className="featured-meta">
            <div className="fm-brand">
              <OMark size={22} />
              <span>Aurora · Wednesday morning</span>
            </div>

            <div className="fm-why">
              <div className="fm-label">Why this, why now</div>
              <div className="fm-reasons">
                <div className="fm-r"><span className="r-dot" /> Chosen for the evening before your Osaka meetings</div>
                <div className="fm-r"><span className="r-dot" /> Kaiseki menu closes at 21:30 — comfortable for a 6 AM flight</div>
                <div className="fm-r"><span className="r-dot" /> Two members of your circle stayed here last spring</div>
              </div>
            </div>

            <div className="fm-actions">
              <button className="fm-ghost">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 3h12v18l-6-4-6 4z" /></svg>
                Save
              </button>
              <button className="fm-ghost">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 12v7h16v-7M12 3v13M7 8l5-5 5 5"/></svg>
                Share
              </button>
              <button className="fm-book">Reserve →</button>
            </div>
          </aside>
        </article>
      </div>
    </section>
  )
}
