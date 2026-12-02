import { useRef } from 'react'
import { gsap, useMotion } from '../lib/gsap'

/**
 * Élément qui glisse verticalement à une vitesse différente du défilement
 * (effet de profondeur). `amount` en pixels, négatif pour monter.
 */
export default function Float({ children, className = '', amount = 32, as: Tag = 'div' }) {
  const ref = useRef(null)
  useMotion(() => {
    gsap.fromTo(
      ref.current,
      { y: amount },
      {
        y: -amount,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
      },
    )
  }, [amount])
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
