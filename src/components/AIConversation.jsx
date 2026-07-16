import OMark from './OMark.jsx'

const CARDS = [
  { tag: 'Wellness',    title: 'Amangiri, three nights',     loc: 'Utah · Sept 12' },
  { tag: 'Travel',      title: 'A private villa in Cap Ferrat', loc: 'Côte d’Azur · Sept 19' },
  { tag: 'Experiences', title: 'Dawn on Hallasan with a guide',  loc: 'Jeju · Sept 26' },
]

export default function AIConversation() {
  return (
    <section id="conversation" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>Or simply ask. Aurora answers with rooms, not links.</h2>
          <div className="side">
            The conversation carries everything Aurora already knows about you.
            Rich cards appear inline — save, share, or reserve without leaving the chat.
          </div>
        </div>

        <div className="convo">
          <div className="convo-head">
            <div className="convo-dot" />
            <div>Aurora · Online</div>
          </div>

          <div className="convo-scroll">
            <div className="convo-msg you">
              <div className="convo-bubble">I have a free weekend in September.</div>
            </div>

            <div className="convo-msg aurora">
              <div className="convo-avatar"><OMark size={26} /></div>
              <div>
                <div className="convo-bubble">
                  Based on your recent travel and wellness preferences, here are three curated escapes.
                </div>
                <div className="convo-cards">
                  {CARDS.map((c, i) => (
                    <div className={`convo-card art-${['travel', 'wellness', 'experiences'][i]}`} key={c.title}>
                      <div className="convo-card-body">
                        <div className="convo-card-tag">{c.tag}</div>
                        <div className="convo-card-title">{c.title}</div>
                        <div className="convo-card-loc">{c.loc}</div>
                        <div className="convo-card-actions">
                          <button className="convo-mini">Save</button>
                          <button className="convo-mini primary">Reserve</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="convo-msg you">
              <div className="convo-bubble">Hold Amangiri. And a room close to the airport the night before.</div>
            </div>

            <div className="convo-msg aurora">
              <div className="convo-avatar"><OMark size={26} /></div>
              <div className="convo-bubble">
                Done. Amangiri held for Sept 12–14. St. Regis Aspen, night of the 11th. Confirmation on the way.
              </div>
            </div>
          </div>

          <form className="convo-input" onSubmit={(e) => e.preventDefault()}>
            <input placeholder="Ask Aurora anything…" />
            <button type="submit" className="convo-send" aria-label="Send">↑</button>
          </form>
        </div>
      </div>
    </section>
  )
}
