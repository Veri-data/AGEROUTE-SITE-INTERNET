import { useRef, useState, useEffect } from 'react'
import Icon from './Icon'

/**
 * Rail horizontal à défilement natif (scroll-snap), piloté par deux flèches.
 * Le glisser au doigt et le défilement au trackpad restent natifs.
 */
export default function Rail({ children, label, className = '' }) {
  const ref = useRef(null)
  const [state, setState] = useState({ start: true, end: false, progress: 0 })

  useEffect(() => {
    const el = ref.current
    let frame = 0
    const update = () => {
      frame = 0
      const max = el.scrollWidth - el.clientWidth
      setState({
        start: el.scrollLeft <= 4,
        end: el.scrollLeft >= max - 4,
        progress: max > 0 ? el.scrollLeft / max : 1,
      })
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    el.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      el.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  const go = (dir) => {
    const el = ref.current
    const item = el.querySelector(':scope > *')
    const step = item ? item.getBoundingClientRect().width + 24 : el.clientWidth * 0.8
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  return (
    <div className={`rail ${className}`}>
      <div className="rail__track" ref={ref} role="region" aria-label={label} tabIndex={0}>
        {children}
      </div>
      <div className="rail__controls">
        <div className="rail__progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${Math.max(0.08, state.progress)})` }} />
        </div>
        <div className="rail__arrows">
          <button type="button" onClick={() => go(-1)} disabled={state.start} aria-label="Précédent">
            <Icon name="ArrowLeft" size={20} weight="bold" />
          </button>
          <button type="button" onClick={() => go(1)} disabled={state.end} aria-label="Suivant">
            <Icon name="ArrowRight" size={20} weight="bold" />
          </button>
        </div>
      </div>
    </div>
  )
}
