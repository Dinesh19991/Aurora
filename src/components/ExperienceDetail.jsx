import OMark from './OMark.jsx'

const REVIEWS = [
  { n: 'Amara W.', r: 'Athlete', t: 'The onsen at dusk was the closest I have come to stopping time.' },
  { n: 'Julien R.', r: 'Creator', t: 'Every detail — the room, the meal, the walk back — arranged as if I had planned it years in advance.' },
]

const DATES = [
  { d: 'Aug 3',  s: 'Two rooms' },
  { d: 'Aug 4',  s: 'One room' },
  { d: 'Aug 10', s: 'Held for you' },
  { d: 'Aug 17', s: 'Waitlist' },
]

export default function ExperienceDetail() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>Every recommendation, a story worth entering.</h2>
          <div className="side">
            Tap any inspiration to see the room, the reasoning, the reviews, and the dates open to you —
            all in one considered place.
          </div>
        </div>

        <div className="exp-shell">
          <div className="exp-hero art-onsen">
            <div className="exp-hero-caption">
              <div className="featured-tag">Ryokan · Private onsen</div>
              <h3 className="featured-title">Hoshinoya, above the Ōi river.</h3>
              <div className="featured-loc">Arashiyama, Kyoto</div>
            </div>
          </div>

          <div className="exp-grid">
            <div className="exp-story">
              <div className="cg-label">The story</div>
              <p className="exp-p">
                A twenty-five room ryokan reachable only by private boat, folded into the pines
                above the river. The rooms open onto a cedar bath and a slow evening — kaiseki
                served in your suite, breakfast at first light.
              </p>

              <div className="exp-insight">
                <div className="exp-insight-head">
                  <OMark size={22} />
                  <span>Aurora's take</span>
                </div>
                <p className="exp-insight-body">
                  Chosen for the night before your Osaka meetings — light kaiseki, early boat back,
                  and a bath the morning of. Two members of your circle stayed here last spring and
                  asked to return.
                </p>
              </div>

              <div className="cg-label" style={{ marginTop: 24 }}>What members say</div>
              <div className="exp-reviews">
                {REVIEWS.map((r) => (
                  <div className="exp-review" key={r.n}>
                    <div className="exp-review-text">&ldquo;{r.t}&rdquo;</div>
                    <div className="exp-review-who">{r.n} · {r.r}</div>
                  </div>
                ))}
              </div>
            </div>

            <aside className="exp-side">
              <div className="cg-label">Available this month</div>
              <div className="exp-dates">
                {DATES.map((d) => (
                  <button className="exp-date" key={d.d}>
                    <span className="exp-date-d">{d.d}</span>
                    <span className="exp-date-s">{d.s}</span>
                  </button>
                ))}
              </div>

              <div className="exp-price">
                <span className="exp-price-k">From</span>
                <span className="exp-price-v">¥ 168,000 <span>/ night</span></span>
              </div>

              <div className="exp-actions">
                <button className="fm-ghost">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 3h12v18l-6-4-6 4z" /></svg>
                  Save
                </button>
                <button className="fm-book" style={{ flex: 1 }}>Reserve →</button>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  )
}
