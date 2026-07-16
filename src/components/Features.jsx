import OMark from './OMark.jsx'

export default function Features() {
  return (
    <section id="features" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>Recommendations tuned to the shape of your week.</h2>
          <div className="side">
            Aurora studies your calendar, travel, and taste — and only surfaces the handful of things
            that fit. No infinite feed. No trending badges. No noise.
          </div>
        </div>

        <div className="features">
          <div className="feat">
            <div className="label">Personal by design</div>
            <div className="demo">
              <div className="demo-taste">
                <div className="taste-row"><span className="taste-k">Travel</span><span className="taste-v">Kyoto · Cap Ferrat</span></div>
                <div className="taste-row"><span className="taste-k">Dining</span><span className="taste-v">Kaiseki · Small counters</span></div>
                <div className="taste-row"><span className="taste-k">Wellness</span><span className="taste-v">Recovery · Thurs</span></div>
              </div>
            </div>
            <div className="caption">
              A private profile learned from what you save, decline, and return to — never shared, never sold.
            </div>
          </div>

          <div className="feat">
            <div className="label">Every choice, with a reason</div>
            <div className="demo">
              <div className="demo-reason">
                <div className="r-line"><span className="r-dot" /> Because you loved Sazenka</div>
                <div className="r-line"><span className="r-dot" /> Light enough for a 6 AM flight</div>
                <div className="r-line dim"><span className="r-dot" /> Available in your travel window</div>
              </div>
            </div>
            <div className="caption">
              Every recommendation shows why it was chosen — for your calendar, your goals, your circle.
            </div>
          </div>

          <div className="feat">
            <div className="label">Save, plan, book — in one motion</div>
            <div className="demo">
              <div className="demo-actions">
                <div className="act-chip"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 3h12v18l-6-4-6 4z"/></svg> Save</div>
                <div className="act-chip"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 12v7h16v-7M12 3v13M7 8l5-5 5 5"/></svg> Share</div>
                <div className="act-chip primary">Reserve →</div>
              </div>
            </div>
            <div className="caption">
              From inspiration to confirmed reservation without forms, phone calls, or forwarded emails.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
