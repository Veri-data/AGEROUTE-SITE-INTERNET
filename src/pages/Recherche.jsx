import { useMemo, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Icon from '../components/Icon'
import Pagination from '../components/Pagination'
import usePagination from '../lib/usePagination'
import { Highlighted } from '../components/SearchDialog'
import { coverImages } from '../data/site'
import { search, typeLabel, SEARCH_TYPES, TYPE_ICONS } from '../lib/search'
import { t } from '../i18n'

/** Page de résultats de la recherche globale (?q=…&type=…). */
export default function Recherche() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const type = SEARCH_TYPES.includes(params.get('type')) ? params.get('type') : ''

  const all = useMemo(() => (q.trim().length >= 2 ? search(q) : []), [q])
  const list = type ? all.filter((r) => r.type === type) : all
  const pager = usePagination(list, 10)
  const top = useRef(null)

  const set = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    next.delete('page')
    setParams(next, { replace: true })
  }

  return (
    <>
      <PageHeader title={t('page.recherche.title')} eyebrow={t('search.title')} image={coverImages.recherche} translated />
      <section className="section">
        <div className="container results">
          <form role="search" onSubmit={(e) => e.preventDefault()} className="results__form">
            <label className="search search--lg">
              <Icon name="MagnifyingGlass" size={24} />
              <span className="sr-only">{t('search.label')}</span>
              <input type="search" value={q} onChange={(e) => set('q', e.target.value)} placeholder={t('search.placeholder')} autoFocus />
              {q && (
                <button type="button" onClick={() => set('q', '')} aria-label={t('search.clear')}>
                  <Icon name="X" size={16} weight="bold" />
                </button>
              )}
            </label>
          </form>

          {q.trim().length >= 2 && (
            <>
              <div className="tabs" role="group" aria-label={t('search.filter')}>
                {['', ...SEARCH_TYPES].map((ty) => {
                  const n = ty ? all.filter((r) => r.type === ty).length : all.length
                  if (ty && !n) return null
                  return (
                    <button key={ty || 'all'} type="button" className={`tabs__btn${type === ty ? ' is-active' : ''}`} aria-pressed={type === ty} onClick={() => set('type', ty)}>
                      {ty ? typeLabel(ty, true) : t('docs.all')}
                      <span className="count-pill">{n}</span>
                    </button>
                  )
                })}
              </div>
              <p className="results-count" aria-live="polite" ref={top}>
                {t('search.count', { n: list.length })}
              </p>
            </>
          )}

          {list.length > 0 ? (
            <>
              <ul className="results__list">
                {pager.items.map((r) => {
                  const body = (
                    <>
                      <span className="results__icon" aria-hidden="true">
                        <Icon name={TYPE_ICONS[r.type]} size={22} />
                      </span>
                      <span className="results__body">
                        <span className="tender__meta">
                          <span className="tender__cat">{typeLabel(r.type)}</span>
                          {r.meta && <span>{r.meta}</span>}
                        </span>
                        <span className="results__title">
                          <Highlighted text={r.title} query={q} />
                        </span>
                      </span>
                      <Icon name={r.to ? 'ArrowRight' : 'ArrowUpRight'} size={18} weight="bold" />
                    </>
                  )
                  return (
                    <li key={`${r.type}-${r.title}-${r.to || r.href}`}>
                      {r.to ? (
                        <Link to={r.to} className="results__item">
                          {body}
                        </Link>
                      ) : (
                        <a href={r.href} target="_blank" rel="noopener noreferrer" className="results__item">
                          {body}
                          <span className="sr-only">({t('a11y.newTab')})</span>
                        </a>
                      )}
                    </li>
                  )
                })}
              </ul>
              <Pagination {...pager} anchorRef={top} />
            </>
          ) : (
            <div className="empty">
              <Icon name="MagnifyingGlass" size={48} weight="light" />
              <h2>{q.trim().length >= 2 ? t('search.none', { q }) : t('search.start')}</h2>
              <p>{t('search.tips')}</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
