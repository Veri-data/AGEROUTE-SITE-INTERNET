import { useRef } from 'react'
import { gsap, useMotion, EASE } from '../lib/gsap'

/**
 * Apparition au scroll (GSAP + ScrollTrigger), jouée une seule fois.
 * `stagger` > 0 anime les enfants directs l'un après l'autre.
 * `variant="clip"` dévoile un visuel comme un rideau qui se lève.
 */
export default function Reveal({
  children,
  as: Tag = 'div',
  delay = 0,
  y = 32,
  stagger = 0,
  variant = 'rise',
  className = '',
  ...rest
}) {
  const ref = useRef(null)

  useMotion(() => {
    const el = ref.current
    if (!el) return
    const targets = stagger ? Array.from(el.children) : el
    const scrollTrigger = { trigger: el, start: 'top 88%', once: true }
    if (variant === 'clip') {
      gsap.fromTo(
        targets,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, delay, stagger, ease: EASE, scrollTrigger, clearProps: 'clipPath' },
      )
      return
    }
    // clearProps : rend la main au CSS (effets de survol) une fois l'entrée terminée
    gsap.fromTo(
      targets,
      { opacity: 0, y },
      { opacity: 1, y: 0, duration: 0.8, delay, stagger, ease: EASE, scrollTrigger, clearProps: 'opacity,transform' },
    )
  }, [delay, y, stagger, variant])

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  )
}
