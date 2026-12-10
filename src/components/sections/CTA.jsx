import SectionHeading from '../common/SectionHeading'
import Button, { ArrowUpRight } from '../common/Button'
import { useReveal, useScrollProgress } from '../../hooks/useScroll'
import { site } from '../../data/services'
import mark from '../../assets/images/logo-mark.png'

const Icon = ({ d }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
)

const cards = [
  {
    label: 'Call us',
    value: site.phoneDisplay,
    href: site.phoneHref,
    icon: <Icon d={<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />} />,
  },
  {
    label: 'Instagram',
    value: `@${site.instagram}`,
    href: site.instagramHref,
    external: true,
    icon: <Icon d={<><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></>} />,
  },
  {
    label: 'Visit us',
    value: site.address,
    sub: site.city,
    href: site.mapsHref,
    external: true,
    icon: <Icon d={<><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>} />,
  },
]

export default function CTA() {
  const [gridRef, gridIn] = useReveal({ threshold: 0.2 })
  const [coinRef, progress] = useScrollProgress()
  return (
    <section id="contact" className="band contact">
      <div className="contact__inner">
        <div className="contact__head">
          <SectionHeading kicker="Contact" title="Drop in anytime. We never close." />
          <div className="coin-wrap" ref={coinRef} aria-hidden="true">
            <div className="coin" style={{ transform: `rotateY(${progress * 540 - 90}deg) rotateX(12deg)` }}>
              <div className="coin__face"><img src={mark} alt="" /></div>
              <div className="coin__face coin__face--back"><span>24/7</span></div>
            </div>
          </div>
        </div>

        <ul ref={gridRef} className={`contact__grid ${gridIn ? 'is-in' : ''}`}>
          {cards.map((c, i) => (
            <li key={c.label} style={{ transitionDelay: `${i * 110}ms` }}>
              <a className="contact__card" href={c.href}
                {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <span className="contact__icon">{c.icon}</span>
                <span className="contact__label">{c.label}</span>
                <span className="contact__value">{c.value}</span>
                {c.sub && <span className="contact__sub">{c.sub}</span>}
                <span className="contact__go" aria-hidden="true"><ArrowUpRight /></span>
              </a>
            </li>
          ))}
        </ul>

        <div className="contact__hours">
          <p><strong>Open 24 hours</strong>, 7 days a week.</p>
          <Button href={site.mapsHref} external variant="yellow" icon={<ArrowUpRight />}>Get directions</Button>
        </div>
      </div>
    </section>
  )
}
