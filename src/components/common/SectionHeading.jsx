import { Fragment } from 'react'
import { useReveal } from '../../hooks/useScroll'

/** Heading whose words rise into place one after another. */
export default function SectionHeading({ kicker, title, as: Tag = 'h2', align = 'left', className = '' }) {
  const [ref, inView] = useReveal({ threshold: 0.4 })
  const words = title.split(' ')
  return (
    <div ref={ref} className={`sh sh--${align} ${inView ? 'is-in' : ''} ${className}`}>
      {kicker && <p className="sh__kicker">{kicker}</p>}
      <Tag className="sh__title">
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="word">
              <span style={{ transitionDelay: `${i * 70}ms` }}>{w}</span>
            </span>
            {i < words.length - 1 ? ' ' : ''}
          </Fragment>
        ))}
      </Tag>
    </div>
  )
}
