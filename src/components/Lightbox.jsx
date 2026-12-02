import { useEffect, useRef } from 'react'
import Icon from './Icon'
import { t } from '../i18n'

/**
 * Visionneuse d'images accessible : Échap ferme, flèches pour naviguer,
 * le focus revient sur l'élément d'origine à la fermeture.
 */
export default function Lightbox({ items, index, onClose, onChange }) {
  const closeRef = useRef(null)
  const open = index !== null
  const many = items.length > 1
  const go = (step) => onChange((index + step + items.length) % items.length)

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement
    closeRef.current?.focus()
    document.body.classList.add('is-locked')
    return () => {
      document.body.classList.remove('is-locked')
      opener?.focus?.()
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (many && e.key === 'ArrowRight') go(1)
      if (many && e.key === 'ArrowLeft') go(-1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  if (!open) return null
  const item = items[index]

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.cap} onClick={onClose}>
      <button ref={closeRef} type="button" className="lightbox__btn lightbox__close" onClick={onClose}>
        <Icon name="X" size={24} weight="bold" />
        <span className="sr-only">{t('modal.close')}</span>
      </button>
      {many && (
        <>
          <button
            type="button"
            className="lightbox__btn lightbox__prev"
            onClick={(e) => {
              e.stopPropagation()
              go(-1)
            }}
          >
            <Icon name="CaretLeft" size={24} weight="bold" />
            <span className="sr-only">{t('gallery.prev')}</span>
          </button>
          <button
            type="button"
            className="lightbox__btn lightbox__next"
            onClick={(e) => {
              e.stopPropagation()
              go(1)
            }}
          >
            <Icon name="CaretRight" size={24} weight="bold" />
            <span className="sr-only">{t('gallery.next')}</span>
          </button>
        </>
      )}
      <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
        <img src={item.src} alt={item.cap} />
        <figcaption>
          <span>{item.cap}</span>
          {many && (
            <span className="lightbox__count">
              {index + 1} / {items.length}
            </span>
          )}
        </figcaption>
      </figure>
    </div>
  )
}
