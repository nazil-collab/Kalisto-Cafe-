import { navigation } from '../../data/navigation'
import { site } from '../../data/services'
import { scrollToId } from '../../utils/helpers'
import mark from '../../assets/images/logo-mark-yellow.png'

export default function Footer() {
  const go = (e, id) => {
    if (!document.getElementById(id)) return
    e.preventDefault()
    scrollToId(id)
  }
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <img src={mark} alt="" width="64" height="40" />
          <p className="footer__name">Kalisto Cafe</p>
          <p className="footer__line">Good food. Good mood.</p>
        </div>
        <nav className="footer__nav" aria-label="Footer">
          {navigation.map((n) => (
            <a key={n.id} href={`./#${n.id}`} onClick={(e) => go(e, n.id)}>{n.label}</a>
          ))}
        </nav>
        <div className="footer__meta">
          <p>{site.address}, {site.city}</p>
          <p>Open 24/7, 7 days a week</p>
          <p>© {new Date().getFullYear()} Kalisto Cafe</p>
        </div>
      </div>
    </footer>
  )
}
