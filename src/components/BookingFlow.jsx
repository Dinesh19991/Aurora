const STEPS = [
  {
    n: '1',
    label: 'Inspiration',
    title: 'A single ryokan surfaces on Wednesday morning.',
    detail: 'Aurora presents one suggestion, timed to your calendar and your circle.',
  },
  {
    n: '2',
    label: 'Details',
    title: 'The story, the reasoning, the dates.',
    detail: 'Everything you need in one considered page — no forms, no forwarded emails.',
  },
  {
    n: '3',
    label: 'Reserve',
    title: 'One tap — Aurora holds the room and confirms with the property.',
    detail: 'You approve before anything is booked. Nothing goes out silently.',
  },
  {
    n: '4',
    label: 'Confirmed',
    title: 'Written confirmation, calendar hold, driver, wake-up.',
    detail: 'Delivered the way a good assistant would — quiet, complete, on your calendar.',
  },
]

export default function BookingFlow() {
  return (
    <section id="booking" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>From inspiration to confirmed, in four quiet moves.</h2>
          <div className="side">
            Booking with Aurora is one continuous motion — no tabs, no phone calls,
            no follow-up emails. You approve once, and the rest is done.
          </div>
        </div>

        <div className="flow">
          {STEPS.map((s, i) => (
            <div className="flow-step" key={s.n}>
              <div className="flow-head">
                <span className="flow-n">{s.n}</span>
                <span className="flow-label">{s.label}</span>
              </div>
              <div className="flow-title">{s.title}</div>
              <div className="flow-detail">{s.detail}</div>
              {i < STEPS.length - 1 && <div className="flow-connector" aria-hidden="true">→</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
