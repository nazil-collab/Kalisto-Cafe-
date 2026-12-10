import { useEffect, useRef, useState } from 'react'
import SectionHeading from '../common/SectionHeading'
import Button, { ArrowUpRight } from '../common/Button'
import { useReveal } from '../../hooks/useScroll'
import { reviews } from '../../data/reviews'
import { site } from '../../data/services'
import { easeOutCubic, prefersReducedMotion } from '../../utils/helpers'

const Star = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.2l-5.9 3.2 1.3-6.5L2.5 9.4l6.6-.8z" /></svg>
)

function Stars({ value, max = 5 }) {
  return (
    <span className="stars" style={{ '--fill': `${(value / max) * 100}%` }} aria-label={`${value} out of ${max} stars`}>
      <span className="stars__base">{Array.from({ length: max }, (_, i) => <Star key={i} />)}</span>
      <span className="stars__top">{Array.from({ length: max }, (_, i) => <Star key={i} />)}</span>
    </span>
  )
}

function RatingCounter() {
  const [ref, inView] = useReveal({ threshold: 0.5 })
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (prefersReducedMotion()) { setValue(site.rating); return }
    const start = performance.now()
    const duration = 1800
    let raf
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      setValue(site.rating * easeOutCubic(t))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView])

  return (
    <div ref={ref} className="rating">
      <p className="rating__num" aria-label={`Rated ${site.rating} out of 5 on Google`}>
        <span aria-hidden="true">{value.toFixed(1)}</span>
        <small aria-hidden="true">/5</small>
      </p>
      <Stars value={value} />
      <p className="rating__label">Rated on Google by our guests</p>
      <Button href={site.reviewsHref} external variant="dark" icon={<ArrowUpRight />}>Read reviews on Google</Button>
    </div>
  )
}

export default function Testimonials() {
  const trackRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const goTo = (i) => {
    const track = trackRef.current
    if (!track) return
    const n = (i + reviews.length) % reviews.length
    const slide = track.children[n]
    track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }

  // Keep the dots in sync with the native scroller.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setIndex(Number(e.target.dataset.i))
      }),
      { root: track, threshold: 0.6 }
    )
    Array.from(track.children).forEach((c) => io.observe(c))
    return () => io.disconnect()
  }, [])

  // Gentle autoplay, paused on hover/focus and for reduced motion.
  useEffect(() => {
    if (paused || prefersReducedMotion()) return
    const t = setInterval(() => goTo(index + 1), 7000)
    return () => clearInterval(t)
  }, [index, paused])

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(index + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(index - 1) }
  }

  return (
    <section id="reviews" className="band reviews">
      <div className="reviews__inner">
        <div className="reviews__head">
          <SectionHeading kicker="Reviews" title="What Kaloor says about us" />
          <RatingCounter />
        </div>

        <div className="carousel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
          <div className="carousel__track" ref={trackRef} tabIndex={0} onKeyDown={onKey}
            role="region" aria-roledescription="carousel" aria-label="Guest reviews">
            {reviews.map((r, i) => (
              <article key={r.name} className={`review ${index === i ? 'is-current' : ''}`} data-i={i}
                aria-roledescription="slide" aria-label={`Review ${i + 1} of ${reviews.length}`}>
                <div className="review__top">
                  <span className="review__avatar" aria-hidden="true">{r.name[0]}</span>
                  <div>
                    <p className="review__name">{r.name}</p>
                    <p className="review__meta">{r.meta}</p>
                  </div>
                  <Stars value={5} />
                </div>
                <blockquote className="review__text">{r.text}</blockquote>
                <ul className="review__scores">
                  {Object.entries(r.scores).map(([k, v]) => <li key={k}><span>{k}</span> {v}/5</li>)}
                </ul>
              </article>
            ))}
          </div>

          <div className="carousel__controls">
            <button type="button" className="carousel__btn" onClick={() => goTo(index - 1)} aria-label="Previous review">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            </button>
            <div className="carousel__dots">
              {reviews.map((r, i) => (
                <button key={r.name} type="button" className={`carousel__dot ${index === i ? 'is-active' : ''}`}
                  onClick={() => goTo(i)} aria-label={`Show review ${i + 1}`} aria-current={index === i} />
              ))}
            </div>
            <button type="button" className="carousel__btn" onClick={() => goTo(index + 1)} aria-label="Next review">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
