import { useRef, useEffect } from 'react'
import { ScrollTrigger, MOTION_OK } from '../lib/gsap'

/**
 * Grande phrase dont chaque mot passe du ton atténué au ton plein,
 * l'un après l'autre, au rythme du défilement (ScrollTrigger, rAF).
 * `lines` : tableau de lignes ; un segment entre * * prend l'accent.
 */
export default function TaglineReveal({ lines, eyebrow, id }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    const words = Array.from(el.querySelectorAll('.tagline__word'))
    if (!window.matchMedia(MOTION_OK).matches) {
      words.forEach((w) => w.classList.add('is-on'))
      return
    }
    let last = -1
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 78%',
      end: 'bottom 45%',
      onUpdate(self) {
        const count = Math.round(self.progress * words.length)
        if (count === last) return
        last = count
        words.forEach((w, i) => w.classList.toggle('is-on', i < count))
      },
    })
    return () => st.kill()
  }, [lines])

  return (
    <section className="tagline" aria-labelledby={id}>
      <div className="container">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className="tagline__text" id={id} ref={ref}>
          <span className="sr-only">{lines.join(' ').replace(/\*/g, '')}</span>
          <span aria-hidden="true">
            {lines.map((line, li) => (
              <span className="tagline__line" key={li}>
                {line.split(/(\*[^*]+\*)/).filter(Boolean).map((seg, si) => {
                  const accent = seg.startsWith('*')
                  return seg
                    .replace(/\*/g, '')
                    .split(' ')
                    .filter(Boolean)
                    .map((w, wi) => (
                      <span key={`${si}-${wi}`} className={`tagline__word${accent ? ' tagline__word--accent' : ''}`}>
                        {w}{' '}
                      </span>
                    ))
                })}
              </span>
            ))}
          </span>
        </h2>
      </div>
    </section>
  )
}
