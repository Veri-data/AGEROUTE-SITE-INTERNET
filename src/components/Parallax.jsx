import { useRef } from 'react'
import { gsap, useMotion } from '../lib/gsap'

/**
 * Image de fond en parallaxe (GSAP / ScrollTrigger scrub, transform uniquement).
 */
export default function Parallax({ image, alt = '', className = '', speed = 14, priority = false }) {
  const wrapRef = useRef(null)
  const imgRef = useRef(null)

  useMotion(() => {
    gsap.fromTo(
      imgRef.current,
      { yPercent: -speed / 2 },
      {
        yPercent: speed / 2,
        ease: 'none',
        scrollTrigger: { trigger: wrapRef.current, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    )
  }, [speed])

  return (
    <div ref={wrapRef} className={`parallax ${className}`}>
      <img
        ref={imgRef}
        src={image}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="parallax__img"
      />
    </div>
  )
}
