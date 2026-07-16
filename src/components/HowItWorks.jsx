const STEPS = [
  { n: '1', body: <>Tell Aurora what a good week looks like. <b>Travel, dining, wellness, the rhythm you keep.</b></> },
  { n: '2', body: <>Aurora surfaces a handful of ideas each day, each with a <b>reason it was chosen for you.</b></> },
  { n: '3', body: <>Save what interests you. <b>Reserve in one tap</b> — Aurora handles the rest.</> },
  { n: '4', body: <>The more you use it, the sharper it gets. Aurora <b>learns your taste continuously.</b></> },
]

export default function HowItWorks() {
  return (
    <section id="how" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>How it works</h2>
        </div>
        <div className="how">
          {STEPS.map((s) => (
            <div className="step" key={s.n}>
              <div className="n">{s.n}</div>
              <div className="t">{s.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
