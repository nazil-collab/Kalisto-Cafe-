import { Fragment } from 'react'
import { useReveal } from '../../hooks/useScroll'

const words = ['Good', 'food,', 'great', 'company', 'and', 'Kalisto.']

/** Big one-line tagline that rises in word by word. */
export default function Tagline() {
  const [ref, inView] = useReveal({ threshold: 0.4 })
  return (
    <section className={`tagline ${inView ? 'is-in' : ''}`} ref={ref} aria-label="Our promise">
      <p className="tagline__text">
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="word">
              <span className={w === 'Kalisto.' ? 'tagline__brand' : ''} style={{ transitionDelay: `${i * 90}ms` }}>{w}</span>
            </span>
            {i < words.length - 1 ? ' ' : ''}
          </Fragment>
        ))}
      </p>
    </section>
  )
}
