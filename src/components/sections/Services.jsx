import SectionHeading from '../common/SectionHeading'
import Button, { ArrowUpRight } from '../common/Button'
import { useReveal, useTilt } from '../../hooks/useScroll'
import { signatureItems, site } from '../../data/services'

function SignatureCard({ item, index }) {
  const tiltRef = useTilt(8)
  const [ref, inView] = useReveal({ threshold: 0.2 })
  return (
    <li ref={ref} className={`sig ${inView ? 'is-in' : ''}`} style={{ transitionDelay: `${index * 120}ms` }}>
      <div className="sig__tilt" ref={tiltRef}>
        <div className="sig__img">
          <img src={item.image} alt={item.alt} loading="lazy" />
          <span className="sig__glare" aria-hidden="true" />
          {item.tag && <span className="sig__tag">{item.tag}</span>}
        </div>
        <div className="sig__body">
          <span className="sig__num" aria-hidden="true">{index + 1}</span>
          <h3 className="sig__name">{item.name}</h3>
          <p className="sig__detail">{item.detail}</p>
        </div>
      </div>
    </li>
  )
}

export default function Services() {
  const [menuRef, menuIn] = useReveal({ threshold: 0.3 })
  return (
    <section id="menu" className="band menu">
      <div className="menu__inner">
        <SectionHeading kicker="Signature items" title="The ones everyone comes back for" />
        <ul className="sig-grid">
          {signatureItems.map((item, i) => <SignatureCard key={item.name} item={item} index={i} />)}
        </ul>

        <div ref={menuRef} className={`fullmenu ${menuIn ? 'is-in' : ''}`}>
          <Button href={site.menuPdf} external variant="dark" icon={<ArrowUpRight />}>View our full menu</Button>
        </div>
      </div>
    </section>
  )
}
