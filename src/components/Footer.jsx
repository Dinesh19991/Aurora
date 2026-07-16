import OMark from './OMark.jsx'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="word"><OMark size={20} /> Aurora</div>
            <p>The AI-powered Lifestyle Operating System. Private by default. By invitation.</p>
          </div>
          <div className="footer-col">
            <h5>Aurora</h5>
            <a href="#">Inspiration</a>
            <a href="#">Curators</a>
            <a href="#">Membership</a>
            <a href="#">Journal</a>
          </div>
          <div className="footer-col">
            <h5>Domains</h5>
            <a href="#">Travel</a>
            <a href="#">Dining</a>
            <a href="#">Wellness</a>
            <a href="#">Culture</a>
            <a href="#">Longevity</a>
          </div>
          <div className="footer-col">
            <h5>Studio</h5>
            <a href="#">About</a>
            <a href="#">Careers</a>
            <a href="#">Privacy</a>
            <a href="#">Press</a>
          </div>
        </div>
        <div className="footer-bottom">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <OMark size={16} /> © Aurora. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}
