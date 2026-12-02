import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Icon from './Icon'
import { t } from '../i18n'

/** Sommaire collant des sections d'une page (ancres internes), avec suivi de la section visible. */
export default function AnchorNav({ items }) {
  const { pathname, search } = useLocation()
  const [active, setActive] = useState(null)
  const ids = items.map((it) => it.id).join(',')

  useEffect(() => {
    const els = ids.split(',').map((id) => document.getElementById(id)).filter(Boolean)
    if (!els.length || !('IntersectionObserver' in window)) return undefined
    const visible = new Map()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting))
        setActive(els.find((el) => visible.get(el.id))?.id ?? null)
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])

  return (
    <nav className="anchor-nav" aria-label={t('a11y.onThisPage')}>
      <div className="container">
        <ul>
          {items.map((it) => (
            <li key={it.id}>
              <Link to={{ pathname, search, hash: `#${it.id}` }} aria-current={active === it.id ? 'location' : undefined}>
                {it.icon && <Icon name={it.icon} size={18} />}
                {it.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
