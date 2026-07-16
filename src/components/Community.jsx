const TRENDING = [
  { rank: '01', title: 'The Fasting Method at Lanserhof Sylt',        domain: 'Longevity',   saves: 84 },
  { rank: '02', title: 'A single stool at Sushi Saitō, Ginza',        domain: 'Dining',      saves: 210 },
  { rank: '03', title: 'Dawn on Hallasan with a former Olympic guide', domain: 'Experiences', saves: 62 },
  { rank: '04', title: 'A tea ceremony in Uji, unhurried',            domain: 'Culture',     saves: 51 },
]

const MENTIONS = [
  { who: 'Amara & 4 others', act: 'saved',   what: 'Aman Kyoto',        when: 'this morning' },
  { who: 'Julien Roux',      act: 'booked',  what: 'Cenci · Okazaki',   when: 'Weds' },
  { who: 'Kenji & Priya',    act: 'planned', what: 'Cap Ferrat · Sept', when: 'yesterday' },
]

export default function Community() {
  return (
    <section id="community" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>Trending across the Aurora circle.</h2>
          <div className="side">
            What members are quietly saving and booking this week. Private by default —
            only your own circle sees your name.
          </div>
        </div>

        <div className="community-grid">
          <div className="trending">
            <div className="cg-label">This week's trending</div>
            <div className="trend-list">
              {TRENDING.map((t) => (
                <div className="trend-row" key={t.rank}>
                  <span className="trend-n">{t.rank}</span>
                  <div className="trend-body">
                    <div className="trend-title">{t.title}</div>
                    <div className="trend-meta">{t.domain} · {t.saves} saves</div>
                  </div>
                  <button className="trend-save" aria-label="Save">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 3h12v18l-6-4-6 4z"/></svg>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="mentions">
            <div className="welcome-card">
              <div className="wc-eyebrow">Your daily curation</div>
              <div className="wc-name">Good morning —</div>
              <p className="wc-body">
                Three quiet things chosen for today, around your Kyoto trip and Thursday's recovery block.
              </p>
              <a href="#featured" className="wc-cta">See today's picks <span className="col-arrow">→</span></a>
            </div>

            <div className="mention-feed">
              <div className="cg-label">From your circle</div>
              <div className="mention-list">
                {MENTIONS.map((m) => (
                  <div className="mention" key={m.what}>
                    <div className="m-avs">
                      <span className="m-av a1" />
                      <span className="m-av a2" />
                      <span className="m-av a3" />
                    </div>
                    <div className="m-text">
                      <b>{m.who}</b> {m.act} <em>{m.what}</em>
                      <span className="m-when">{m.when}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
