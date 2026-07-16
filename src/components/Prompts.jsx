import { useState } from 'react'

const CATEGORIES = [
  { id: 'travel', label: 'Travel' },
  { id: 'dining', label: 'Dining' },
  { id: 'wellness', label: 'Wellness' },
  { id: 'culture', label: 'Culture' },
  { id: 'longevity', label: 'Longevity' },
  { id: 'soon', label: 'more coming soon', soon: true },
]

const PROMPTS_BY_CAT = {
  travel: [
    'Two quiet nights in Kyoto next week — somewhere with an onsen',
    'A villa in Cap Ferrat for the family, walking distance to town',
  ],
  dining: [
    'A tasting menu for Wednesday, nothing too rich — early flight after',
    "Chef's counter, ten seats or fewer, walkable from the hotel",
  ],
  wellness: [
    'A recovery day the morning after Thursday’s long-haul',
    'A trainer for two mornings while I’m in Zurich',
  ],
  culture: [
    'A private morning at the Miho Museum before it opens',
    'A tea ceremony in Uji, somewhere unhurried',
  ],
  longevity: [
    'A fasting week in September I can build around meetings',
    'The best sleep clinic I can visit in a single weekend',
  ],
}

export default function Prompts() {
  const [cat, setCat] = useState('travel')

  const handlePromptClick = (text) => {
    window.dispatchEvent(new CustomEvent('try-prompt', { detail: text }))
  }

  return (
    <section className="prompts-block">
      <div className="wrap">
        <div className="prompts-head-centered">
          <span className="prompts-sub">Ask Aurora</span>
          <h3 className="prompts-title">Conversation Starters</h3>
          <p className="prompts-desc">
            Select a domain to preview how members converse with their lifestyle operating system.
          </p>
        </div>

        <div className="prompts-tabs">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              className={`chip${cat === c.id ? ' on' : ''}${c.soon ? ' soon' : ''}`}
              onClick={() => !c.soon && setCat(c.id)}
              disabled={c.soon}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="prompts-list">
          {PROMPTS_BY_CAT[cat].map((p) => (
            <div key={p} className="prompt-card" onClick={() => handlePromptClick(p)}>
              <div className="prompt-card-text">"{p}"</div>
              <div className="prompt-card-footer">
                <span>Sample Query</span>
                <span className="prompt-card-action">
                  Try prompt
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
