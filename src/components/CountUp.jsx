import { useRef } from 'react'
import { gsap, useMotion } from '../lib/gsap'

const nf = new Intl.NumberFormat('fr-FR')
// Espace insécable classique : l'espace fine (U+202F) est mal rendue par certaines polices
const show = (v) => nf.format(v).replace(/\u202f/g, '\u00a0')

/**
 * Compteur animé déclenché au scroll. Affiche directement la valeur finale
 * si les animations sont réduites.
 */
export default function CountUp({ value, duration = 2, plain = false }) {
  const ref = useRef(null)
  const fmt = (v) => (plain ? String(v) : show(v))

  useMotion(() => {
    const el = ref.current
    if (!el) return
    const obj = { v: plain ? Math.round(value * 0.97) : 0 }
    el.textContent = fmt(obj.v)
    gsap.to(obj, {
      v: value,
      duration,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      onUpdate() {
        el.textContent = fmt(Math.round(obj.v))
      },
    })
    return () => {
      el.textContent = fmt(value)
    }
  }, [value, duration])

  return <span ref={ref}>{fmt(value)}</span>
}
