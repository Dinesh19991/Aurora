import logoImg from '../Aurora Logo.png'

export default function OMark({ size = 26 }) {
  return (
    <div className="o-mark" style={{ '--s': `${size}px` }}>
      <img src={logoImg} alt="Aurora" />
    </div>
  )
}
