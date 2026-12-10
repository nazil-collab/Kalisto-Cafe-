import { useEffect, useState } from 'react'
import { navigation } from '../../data/navigation'
import { useApp } from '../../context/AppContext'
import { useActiveSection } from '../../hooks/useScroll'
import { scrollToId } from '../../utils/helpers'
import roundLogo from '../../assets/images/logo-round.png'

/**
 * Frosted yellow bar. It slides down when the intro finishes, as the logo
 * flies into its spot, and stays at the top.
 */
export default function Navbar() {
  const { introPhase, menuOpen, setMenuOpen } = useApp()
  const active = useActiveSection(navigation.map((n) => n.id))
  // The "Kalisto Cafe" name pops in only once the storefront photo has scrolled away.
  const [pastHero, setPastHero] = useState(false)
  useEffect(() => {
    const check = () => {
      const photo = document.querySelector('.hero__photo')
      setPastHero(!photo || photo.getBoundingClientRect().bottom < 70)
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => { window.removeEventListener('scroll', check); window.removeEventListener('resize', check) }
  }, [])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const go = (e, id) => {
    if (!document.getElementById(id)) return // let the link load the home page
    e.preventDefault()
    setMenuOpen(false)
    scrollToId(id)
  }

  // Visible as soon as the intro hands over; the bar slides down as the logo lands in it.
  const show = introPhase === 'done'

  return (
    <header className={`nav ${show ? 'nav--show' : ''} ${menuOpen ? 'nav--open' : ''} ${pastHero || menuOpen ? 'nav--named' : ''}`} aria-hidden={!show}>
      <div className="nav__inner">
        <a href="./#home" className="nav__brand" onClick={(e) => go(e, 'home')} aria-label="Kalisto Cafe, back to top"
          tabIndex={show ? 0 : -1}>
          <img id="brand-target" className="nav__badge" src={roundLogo} alt="" width="40" height="40" />
          <span className="nav__wordmark"><span>Kalisto Cafe</span></span>
        </a>

        <nav className="nav__links" aria-label="Main">
          {navigation.map((item) => (
            <a key={item.id} href={`./#${item.id}`} tabIndex={show ? 0 : -1}
              className={`nav__link ${active === item.id ? 'is-active' : ''}`}
              onClick={(e) => go(e, item.id)}>
              {item.label}
            </a>
          ))}
        </nav>

        <button type="button" className="nav__toggle" aria-expanded={menuOpen} aria-controls="mobile-menu"
          tabIndex={show ? 0 : -1}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
      </div>

      <div id="mobile-menu" className="nav__sheet" hidden={!menuOpen}>
        {navigation.map((item) => (
          <a key={item.id} href={`./#${item.id}`} onClick={(e) => go(e, item.id)}>{item.label}</a>
        ))}
      </div>
    </header>
  )
}
