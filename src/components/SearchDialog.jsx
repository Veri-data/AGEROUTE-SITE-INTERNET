import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from './Icon'
import { t } from '../i18n'
import { search, highlight, typeLabel, closeSearch, useSearchOpen, SEARCH_TYPES, TYPE_ICONS } from '../lib/search'

const QUICK = [
  { to: '/appels-d-offres', key: 'search.quick.tenders', icon: 'Gavel' },
  { to: '/reseau#carte', key: 'search.quick.map', icon: 'MapTrifold' },
  { to: '/projets', key: 'search.quick.projects', icon: 'Crane' },
  { to: '/realisations', key: 'search.quick.achievements', icon: 'CheckCircle' },
  { to: '/documentation', key: 'search.quick.documents', icon: 'FileText' },
  { to: '/alertes', key: 'search.quick.alerts', icon: 'BellRinging' },
]

export function Highlighted({ text, query }) {
  return highlight(text, query).map((s, i) => (s.hit ? <mark key={i}>{s.text}</mark> : <span key={i}>{s.text}</span>))
}

/**
 * Recherche globale avec suggestions automatiques (motif combobox ARIA 1.2).
 * Ouverture : bouton loupe de l'en-tête, Ctrl+K ou « / ».
 */
export default function SearchDialog() {
  const open = useSearchOpen()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [debounced, setDebounced] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef(null)
  const listRef = useRef(null)
  const returnFocus = useRef(null)

  useEffect(() => {
    const id = setTimeout(() => setDebounced(query), 120)
    return () => clearTimeout(id)
  }, [query])

  useEffect(() => {
    if (open) {
      returnFocus.current = document.activeElement
      document.body.classList.add('is-locked')
      requestAnimationFrame(() => inputRef.current?.focus())
    } else {
      document.body.classList.remove('is-locked')
      returnFocus.current?.focus?.()
    }
  }, [open])

  const all = useMemo(() => (debounced.trim().length >= 2 ? search(debounced) : []), [debounced])
  const groups = useMemo(() => {
    const top = all.slice(0, 9)
    return SEARCH_TYPES.map((type) => ({ type, items: top.filter((r) => r.type === type) })).filter((g) => g.items.length)
  }, [all])
  const flat = groups.flatMap((g) => g.items)

  useEffect(() => setActive(0), [debounced])

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [active])

  if (!open) return null

  const close = () => {
    closeSearch()
    setQuery('')
    setDebounced('')
  }

  const go = (r) => {
    close()
    if (r.to) navigate(r.to)
    else if (r.href) window.open(r.href, '_blank', 'noopener,noreferrer')
  }

  const showAll = () => {
    const q = query.trim()
    close()
    navigate(`/recherche?q=${encodeURIComponent(q)}`)
  }

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      close()
    } else if (e.key === 'ArrowDown' && flat.length) {
      e.preventDefault()
      setActive((i) => (i + 1) % flat.length)
    } else if (e.key === 'ArrowUp' && flat.length) {
      e.preventDefault()
      setActive((i) => (i - 1 + flat.length) % flat.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (flat[active]) go(flat[active])
      else if (query.trim().length >= 2) showAll()
    } else if (e.key === 'Tab') {
      // Piège du focus : la fenêtre est modale
      const focusables = e.currentTarget.querySelectorAll('input, button, a[href]')
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
  }

  let n = -1
  const hasQuery = debounced.trim().length >= 2

  return (
    <div className="gsearch" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className="gsearch__panel" role="dialog" aria-modal="true" aria-label={t('search.title')} onKeyDown={onKeyDown}>
        <div className="gsearch__bar">
          <Icon name="MagnifyingGlass" size={24} />
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-expanded={flat.length > 0}
            aria-controls="gsearch-list"
            aria-autocomplete="list"
            aria-activedescendant={flat[active] ? `gsearch-opt-${active}` : undefined}
            aria-label={t('search.label')}
            placeholder={t('search.placeholder')}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
            spellCheck="false"
          />
          <button type="button" className="gsearch__close" onClick={close}>
            <span className="gsearch__esc" aria-hidden="true">Esc</span>
            <span className="sr-only">{t('search.close')}</span>
          </button>
        </div>

        <div className="gsearch__body">
          {!hasQuery && (
            <div className="gsearch__quick">
              <p className="gsearch__heading">{t('search.quick')}</p>
              <ul>
                {QUICK.map((q) => (
                  <li key={q.to}>
                    <button
                      type="button"
                      onClick={() => {
                        close()
                        navigate(q.to)
                      }}
                    >
                      <Icon name={q.icon} size={20} />
                      {t(q.key)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {hasQuery && flat.length === 0 && (
            <p className="gsearch__empty" role="status">
              {t('search.none', { q: debounced.trim() })}
            </p>
          )}

          {flat.length > 0 && (
            <div id="gsearch-list" role="listbox" aria-label={t('search.suggestions')} ref={listRef}>
              {groups.map((g) => (
                <div key={g.type} role="group" aria-labelledby={`gsearch-g-${g.type}`} className="gsearch__group">
                  <p className="gsearch__heading" id={`gsearch-g-${g.type}`} role="presentation">
                    {typeLabel(g.type, true)}
                  </p>
                  {g.items.map((r) => {
                    n += 1
                    const i = n
                    return (
                      <div
                        key={`${r.type}-${r.title}-${r.to || r.href}`}
                        id={`gsearch-opt-${i}`}
                        role="option"
                        aria-selected={i === active}
                        className={`gsearch__opt${i === active ? ' is-active' : ''}`}
                        onMouseMove={() => setActive(i)}
                        onClick={() => go(r)}
                      >
                        <span className="gsearch__icon" aria-hidden="true">
                          <Icon name={TYPE_ICONS[r.type]} size={20} />
                        </span>
                        <span className="gsearch__text">
                          <span className="gsearch__title">
                            <Highlighted text={r.title} query={debounced} />
                          </span>
                          {r.meta && <span className="gsearch__meta">{r.meta}</span>}
                        </span>
                        {r.href && !r.to && <Icon name="ArrowUpRight" size={16} weight="bold" className="gsearch__ext" />}
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          )}
        </div>

        {hasQuery && (
          <div className="gsearch__foot">
            <p aria-live="polite">{t('search.count', { n: all.length })}</p>
            {all.length > 0 && (
              <button type="button" className="link-arrow" onClick={showAll}>
                {t('search.all')} <Icon name="ArrowRight" size={16} weight="bold" />
              </button>
            )}
          </div>
        )}
        <p className="gsearch__help" aria-hidden="true">
          <kbd>↑</kbd>
          <kbd>↓</kbd> {t('search.help.move')} <kbd>↵</kbd> {t('search.help.open')} <kbd>Esc</kbd> {t('search.help.close')}
        </p>
      </div>
    </div>
  )
}
