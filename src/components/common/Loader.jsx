import { useEffect, useRef, useState } from 'react'
import { useApp } from '../../context/AppContext'
import { prefersReducedMotion } from '../../utils/helpers'
import logo from '../../assets/images/logo.png'

const R = 46
const C = 2 * Math.PI * R

/**
 * Intro: the Kalisto logo sits inside a circle that spins and fills like a
 * loader. When it completes, the logo flies to the brand spot in the navbar,
 * where it hands over to the "Kalisto Cafe" wordmark.
 */
export default function Loader() {
  const { introPhase, setIntroPhase } = useApp()
  const [progress, setProgress] = useState(0)
  const logoRef = useRef(null)

  // Fill the ring over ~1.9s (and wait for the page to finish loading).
  useEffect(() => {
    if (prefersReducedMotion()) { setIntroPhase('done'); return }
    document.documentElement.classList.add('is-locked')
    const duration = 1900
    const start = performance.now()
    let loaded = document.readyState === 'complete'
    const onLoad = () => { loaded = true }
    window.addEventListener('load', onLoad)
    let raf
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 2.2)
      setProgress(loaded ? eased : Math.min(eased, 0.9))
      if (t < 1 || !loaded) raf = requestAnimationFrame(tick)
      else setTimeout(() => setIntroPhase('flying'), 250)
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('load', onLoad) }
  }, [])

  // Fly the logo to the navbar brand.
  useEffect(() => {
    if (introPhase !== 'flying') return
    const el = logoRef.current
    const target = document.getElementById('brand-target')
    if (el && target) {
      const a = el.getBoundingClientRect()
      const b = target.getBoundingClientRect()
      const scale = (target.offsetHeight || b.height) / a.height
      const dx = b.left + b.width / 2 - (a.left + a.width / 2)
      // The navbar is tucked above the screen at this point, so aim for where the badge sits once it shows.
      const nav = target.closest('.nav')
      const navShift = nav ? new DOMMatrix(getComputedStyle(nav).transform).m42 : 0
      const dy = b.top - navShift + b.height / 2 - (a.top + a.height / 2)
      el.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`
    }
    const t = setTimeout(() => {
      setIntroPhase('done')
      document.documentElement.classList.remove('is-locked')
    }, 1150)
    return () => clearTimeout(t)
  }, [introPhase])

  if (introPhase === 'done') return null

  return (
    <div className={`loader loader--${introPhase}`} role="status" aria-label="Loading Kalisto Cafe">
      <div className="loader__stage">
        <svg className="loader__ring" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r={R} className="loader__track" />
          <circle cx="50" cy="50" r={R} className="loader__fill"
            strokeDasharray={C} strokeDashoffset={C * (1 - progress)} />
        </svg>
        <img ref={logoRef} className="loader__logo" src={logo} alt="Kalisto Cafe" />
      </div>
      <p className="loader__count" aria-hidden="true">{Math.round(progress * 100)}</p>
    </div>
  )
}
