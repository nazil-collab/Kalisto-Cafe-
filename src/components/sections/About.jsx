import { useEffect, useRef } from 'react'
import SectionHeading from '../common/SectionHeading'
import { useReveal } from '../../hooks/useScroll'
import { prefersReducedMotion } from '../../utils/helpers'
import aboutVideo from '../../assets/videos/about-video.mp4'
import poster from '../../assets/images/about-poster.jpg'

const favourites = ['Kalisto Chicken Loaded Fries', 'Burgers', 'Roasted cashew shake', 'Tender coconut shake']

export default function About() {
  const [textRef, textIn] = useReveal()
  const [frameRef, frameIn] = useReveal({ threshold: 0.25 })
  const videoRef = useRef(null)

  // Play only while the video is on screen; never autoplay for reduced motion.
  useEffect(() => {
    const v = videoRef.current
    if (!v || prefersReducedMotion()) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {})
      else v.pause()
    }, { threshold: 0.2 })
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <section id="about" className="band about">
      <div className="about__inner">
        <div className="about__media">
          <div ref={frameRef} className={`about__frame reveal-img ${frameIn ? 'is-in' : ''}`}>
            <video ref={videoRef} src={aboutVideo} poster={poster} muted loop playsInline preload="metadata"
              aria-label="Fried chicken being cooked and served at Kalisto Cafe" />
          </div>
        </div>

        <div className="about__copy">
          <SectionHeading kicker="About us" title="Your go-to spot in the heart of Kaloor" />
          <div ref={textRef} className={`about__text fade-up ${textIn ? 'is-in' : ''}`}>
            <p>
              Welcome to Kalisto Cafe! We started right here in the heart of Kaloor, Kochi, with a simple goal:
              to be your go-to 24-hour neighborhood hangout for great food and laid-back vibes.
            </p>
            <p>
              Whether you're stopping by for a midday break or a late-night craving, we serve freshly made
              comfort food—from our signature Kalisto Chicken Loaded Fries and burgers to thick roasted cashew
              and tender coconut shakes—all at pocket-friendly prices. Drop in anytime, grab a seat, and make
              yourself at home!
            </p>
            <ul className="about__chips" aria-label="Crowd favourites">
              {favourites.map((f, i) => <li key={f} style={{ transitionDelay: `${300 + i * 80}ms` }}>{f}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
