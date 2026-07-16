import OMark from './OMark.jsx'

export default function Nav() {
  return (
    <div className="nav-outer">
      <nav className="nav">
        <a href="#top" className="brand">
          <OMark size={22} />
          <span className="word">Aurora</span>
        </a>
        <div className="links">
          <a href="#featured">Today</a>
          <a href="#conversation">Ask</a>
          <a href="#collections">Collections</a>
          <a href="#saved">Saved</a>
          <a href="#booking">Booking</a>
          <a href="#profile">Profile</a>
        </div>
        <a href="#apply" className="cta">Request access</a>
      </nav>
    </div>
  )
}
