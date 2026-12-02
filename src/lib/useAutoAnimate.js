import { useEffect } from 'react'
import { MOTION_OK } from './gsap'

// Éléments animés automatiquement à leur entrée dans l'écran (classe `is-in`)
const TARGETS = [
  '.eyebrow',
  '.pcard__media',
  '.ncard__media',
  '.feature__media',
  '.detail__figure',
  '.split__media',
  '.figure',
  '.mission__icon',
  '.step__num',
].join(',')

/**
 * Ajoute `is-in` aux éléments ciblés lorsqu'ils deviennent visibles, une seule fois.
 * Les nouveaux éléments (changement de page, filtres) sont détectés automatiquement.
 * Sans préférence de mouvement, la classe `js-anim` n'est pas posée : tout reste visible.
 */
export default function useAutoAnimate() {
  useEffect(() => {
    if (!window.matchMedia(MOTION_OK).matches || !('IntersectionObserver' in window)) return
    const root = document.documentElement
    root.classList.add('js-anim')

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )
    const scan = (node) => {
      if (!(node instanceof Element)) return
      if (node.matches(TARGETS) && !node.classList.contains('is-in')) io.observe(node)
      node.querySelectorAll(TARGETS).forEach((el) => {
        if (!el.classList.contains('is-in')) io.observe(el)
      })
    }
    scan(document.body)
    const mo = new MutationObserver((muts) => muts.forEach((m) => m.addedNodes.forEach(scan)))
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
      root.classList.remove('js-anim')
    }
  }, [])
}
