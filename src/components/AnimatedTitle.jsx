import { Fragment, useRef } from 'react'
import { gsap, useMotion, EASE } from '../lib/gsap'

/**
 * Titre dont les mots montent un à un derrière un masque quand il entre à l'écran.
 * `title` : chaîne, ou ['partie neutre', 'partie accentuée'].
 */
export default function AnimatedTitle({ title, as: Tag = 'h2', id, className = '' }) {
  const ref = useRef(null)
  const parts = Array.isArray(title) ? title : [title]

  useMotion(() => {
    gsap.fromTo(
      ref.current.querySelectorAll('.split-word > span'),
      { yPercent: 110 },
      {
        yPercent: 0,
        duration: 1,
        ease: EASE,
        stagger: 0.045,
        scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
      },
    )
  }, [parts.join('|')])

  let n = 0
  return (
    <Tag ref={ref} id={id} className={className}>
      <span className="sr-only">{parts.join(' ')}</span>
      <span aria-hidden="true">
        {parts.map((part, pi) => (
          <span key={pi} className={pi === 1 ? 'accent' : undefined}>
            {part.split(' ').map((w) => (
              <Fragment key={n++}>
                <span className="split-word">
                  <span>{w}</span>
                </span>{' '}
              </Fragment>
            ))}
          </span>
        ))}
      </span>
    </Tag>
  )
}
