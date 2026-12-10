import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { useScrollProgress } from '../../hooks/useScroll'
import { site } from '../../data/services'
import storefront from '../../assets/images/hero-image.jpg'
import mark from '../../assets/images/logo-mark.png'

const facts = [`Serving since ${site.since}`, 'Open 24/7', 'Kaloor, Kochi']

export default function Hero() {
  const { introPhase } = useApp()
  const [ref, progress] = useScrollProgress()
  const [loaded, setLoaded] = useState(false)
  const ready = introPhase === 'done' ? 'is-in' : ''

  return (
    <section id="home" className={`hero ${ready} ${loaded ? 'is-loaded' : ''}`}>
      <div className="hero__photo" ref={ref}>
        <div className="hero__zoom">
          <img
            src={storefront}
            onLoad={() => setLoaded(true)}
            ref={(el) => { if (el && el.complete && !loaded) setLoaded(true) }}
            alt="Kalisto Cafe storefront at night on Pottakuzhi Road, Kaloor, with its lit sign"
            style={{ '--drift': `${-Math.max(0, progress - 0.5) * 140}px` }}
          />
        </div>
        <span className="hero__shade" aria-hidden="true" />
        <h1 className="sr-only">Kalisto Cafe, Kaloor, Kochi</h1>
      </div>

      {/* Full-width yellow band that drifts sideways. Two identical halves make the loop seamless. */}
      <div className="marquee" role="note" aria-label={facts.join(', ')}>
        <div className="marquee__track" aria-hidden="true">
          {[0, 1].map((half) => (
            <div className="marquee__group" key={half}>
              {[0, 1, 2].flatMap((r) => facts.map((f) => (
                <span className="marquee__item" key={`${r}-${f}`}>
                  <span>{f}</span>
                  <img src={mark} alt="" className="marquee__mark" />
                </span>
              )))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
