import { Link } from 'react-router-dom'
import Icon from './Icon'
import { t } from '../i18n'

/** Numéros affichés : tous jusqu'à 7 pages, sinon la première, la dernière et les voisines. */
function numbers(page, pages) {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1)
  const set = new Set([1, pages, page - 1, page, page + 1].filter((n) => n >= 1 && n <= pages))
  const sorted = [...set].sort((a, b) => a - b)
  return sorted.flatMap((n, i) => (i && n - sorted[i - 1] > 1 ? ['…', n] : [n]))
}

/**
 * Pagination des listes longues. Le changement de page remplace l'entrée
 * d'historique et ramène en haut de la liste (`anchorRef`), pas de la page.
 */
export default function Pagination({ page, pages, from, to, total, searchFor, anchorRef }) {
  if (pages <= 1) return null

  // Ramène le haut de la liste sous l'en-tête fixe et le sommaire collant éventuel
  const go = () =>
    requestAnimationFrame(() => {
      const el = anchorRef?.current
      if (!el) return
      const header = document.querySelector('.site-header')?.getBoundingClientRect().bottom || 0
      const anchorNav = document.querySelector('.anchor-nav')
      const sticky = anchorNav ? parseFloat(getComputedStyle(anchorNav).top) + anchorNav.offsetHeight : 0
      const offset = Math.max(header, sticky) + 24
      window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - offset })
    })
  const link = (n, content, props = {}) => (
    <Link to={{ search: searchFor(n) }} replace preventScrollReset onClick={go} {...props}>
      {content}
    </Link>
  )

  return (
    <nav className="pagination" aria-label={t('pagination.label')}>
      <p className="pagination__range">{t('pagination.range', { from, to, total })}</p>
      <ul className="pagination__list">
        <li>
          {page > 1 ? (
            link(page - 1, <Icon name="CaretLeft" size={18} weight="bold" />, { className: 'pagination__step', 'aria-label': t('pagination.prev') })
          ) : (
            <span className="pagination__step is-disabled" aria-hidden="true">
              <Icon name="CaretLeft" size={18} weight="bold" />
            </span>
          )}
        </li>
        {numbers(page, pages).map((n, i) => (
          <li key={`${n}-${i}`}>
            {n === '…' ? (
              <span className="pagination__gap" aria-hidden="true">
                …
              </span>
            ) : n === page ? (
              <span className="pagination__num is-current" aria-current="page">
                <span className="sr-only">{t('pagination.page')} </span>
                {n}
              </span>
            ) : (
              link(
                n,
                <>
                  <span className="sr-only">{t('pagination.page')} </span>
                  {n}
                </>,
                { className: 'pagination__num' },
              )
            )}
          </li>
        ))}
        <li>
          {page < pages ? (
            link(page + 1, <Icon name="CaretRight" size={18} weight="bold" />, { className: 'pagination__step', 'aria-label': t('pagination.next') })
          ) : (
            <span className="pagination__step is-disabled" aria-hidden="true">
              <Icon name="CaretRight" size={18} weight="bold" />
            </span>
          )}
        </li>
      </ul>
    </nav>
  )
}
