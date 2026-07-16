const PREFERENCES = [
  { k: 'Cuisine',   v: 'Kaiseki · small counters · low-intervention wine' },
  { k: 'Travel',    v: 'Off-season · slow arrivals · private onsen' },
  { k: 'Wellness',  v: 'Zone-two mornings · breathwork · recovery Thursdays' },
  { k: 'Dislikes',  v: 'Buffet service · flights before 7 AM' },
]

const HISTORY = [
  { p: 'Aman Kyoto',       when: 'Nov 2025' },
  { p: 'Sazenka, Tokyo',    when: 'Nov 2025' },
  { p: 'Lanserhof Tegernsee', when: 'May 2025' },
  { p: 'Villa La Coste',    when: 'Sep 2024' },
]

export default function Profile() {
  return (
    <section id="profile" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>The private profile Aurora keeps of you.</h2>
          <div className="side">
            Every recommendation flows from a single, member-only profile — your taste,
            your travel, your goals. Yours to see, yours to shape. Never shared.
          </div>
        </div>

        <div className="profile-grid">
          <div className="profile-card">
            <div className="profile-head">
              <div className="profile-av" />
              <div>
                <div className="profile-name">A. Member</div>
                <div className="profile-role">Aurora Studio · Member since 2026</div>
              </div>
              <button className="fm-ghost" style={{ marginLeft: 'auto' }}>Edit</button>
            </div>

            <div className="profile-block">
              <div className="cg-label">Preferences</div>
              <div className="profile-prefs">
                {PREFERENCES.map((p) => (
                  <div className="profile-pref" key={p.k}>
                    <span className="pref-k">{p.k}</span>
                    <span className="pref-v">{p.v}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="profile-block">
              <div className="cg-label">Recent history</div>
              <div className="profile-history">
                {HISTORY.map((h) => (
                  <div className="hist-row" key={h.p}>
                    <span>{h.p}</span>
                    <span className="hist-when">{h.when}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="profile-side">
            <div className="profile-tile">
              <div className="cg-label">AI personalization</div>
              <div className="tile-switches">
                <div className="switch-row"><span>Learn from what I save</span><span className="switch on" /></div>
                <div className="switch-row"><span>Use my calendar</span><span className="switch on" /></div>
                <div className="switch-row"><span>Consider circle activity</span><span className="switch on" /></div>
                <div className="switch-row"><span>Location, always</span><span className="switch" /></div>
              </div>
            </div>

            <div className="profile-tile membership">
              <div className="cg-label">Membership</div>
              <div className="mem-name">Aurora Studio</div>
              <div className="mem-body">A named concierge, priority through the partner network, quarterly planning session.</div>
              <a className="wc-cta" href="#">Manage membership <span className="col-arrow">→</span></a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
