const QUOTES = [
  { q: "It's the first product that treats my attention as the scarce thing. Aurora shows me one recommendation, and it's always the right one.", n: 'Simon Tayler', r: 'Founder' },
  { q: "The reasoning under every suggestion is what closed it for me. I know why it was chosen for me — not for everyone.", n: 'Alex Johnson', r: 'Partner, Tessera' },
  { q: 'A ryokan for the night before Osaka, dinner light enough for my 6 AM flight. Aurora just knew.', n: 'Mike Darlington', r: 'CEO, Barrington' },
  { q: "I stopped saving articles I'd never read. Aurora surfaces the two things I actually want each week.", n: 'Nikunj Shetty', r: 'Investor' },
  { q: 'It reads my calendar the way a good chief of staff would. Recovery day slotted right after long-haul, without me asking.', n: 'Amara Wells', r: 'Athlete' },
  { q: "The counter at Cenci in ten minutes, a car booked home — the same driver as last time. This is the concierge I've wanted.", n: 'Julien Roux', r: 'Creator' },
  { q: 'I travel forty weeks a year. Aurora is the first tool that understands what a considered week actually feels like.', n: 'Evan Delaforge', r: 'CTO' },
  { q: 'Small-counter tastings, walkable from the hotel — Aurora finds the rooms I would have found, but faster.', n: 'Brian Ito', r: 'Tastemaker' },
  { q: "Private, quiet, and precise. It never sends anything without asking. That trust is what makes me use it every morning.", n: 'Mylycra Pauleries', r: 'Founder' },
]

export default function Testimonials() {
  return (
    <section id="quotes" className="section">
      <div className="wrap">
        <div className="section-head" style={{ justifyContent: 'center' }}>
          <h2 style={{ textAlign: 'center', margin: '0 auto', maxWidth: '20ch' }}>What members are saying.</h2>
        </div>
        <div className="quotes">
          {QUOTES.map((q, i) => (
            <div className="quote" key={i}>
              <div className="q">&ldquo;{q.q}&rdquo;</div>
              <div className="who">
                <div className="av" />
                <div>
                  <div className="n">{q.n}</div>
                  <div className="r">{q.r}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
