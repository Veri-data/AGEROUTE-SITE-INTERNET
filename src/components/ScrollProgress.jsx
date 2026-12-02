import { useRef, useEffect } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'

/**
 * Barre de progression de lecture en haut de page.
 */
export default function ScrollProgress() {
  const ref = useRef(null)

  useEffect(() => {
    const bar = ref.current
    if (!bar) return
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => gsap.set(bar, { scaleX: self.progress }),
    })
    return () => st.kill()
  }, [])

  return <div ref={ref} className="scroll-progress" aria-hidden="true" />
}
