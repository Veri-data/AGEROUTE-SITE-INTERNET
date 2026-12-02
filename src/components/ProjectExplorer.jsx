import { useMemo, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import Reveal from './Reveal'
import ProjectCard from './ProjectCard'
import Icon from './Icon'
import Button from './Button'
import Pagination from './Pagination'
import usePagination from '../lib/usePagination'
import { projectTypes, projectStatuses, projectRegions, projectYears } from '../data/site'
import { normalize } from '../lib/search'
import { t, tx } from '../i18n'

const STATUS_ORDER = Object.fromEntries(projectStatuses.map((s, i) => [s.id, i]))
const PER_PAGE = 9

/** Paramètres d'URL ↔ filtres : les vues filtrées restent partageables. */
const PARAMS = { region: 'region', type: 'type', status: 'statut', year: 'annee', q: 'q' }

function matches(p, f, skip) {
  if (skip !== 'region' && f.region && !p.regions.includes(f.region)) return false
  if (skip !== 'type' && f.type && p.cat !== f.type) return false
  if (skip !== 'status' && f.status && p.status !== f.status) return false
  if (skip !== 'year' && f.year && p.year !== f.year) return false
  if (f.q) {
    const hay = normalize([p.title, p.subtitle, p.location, p.regions.join(' '), p.excerpt].join(' '))
    if (!normalize(f.q).split(/\s+/).every((w) => hay.includes(w))) return false
  }
  return true
}

function Select({ id, label, value, onChange, options, all }) {
  return (
    <div className="filters__field">
      <label htmlFor={id}>{label}</label>
      <span className="filters__select">
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="">{all}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value} disabled={!o.count && o.value !== value}>
              {o.label} ({o.count})
            </option>
          ))}
        </select>
        <Icon name="CaretDown" size={16} weight="bold" />
      </span>
    </div>
  )
}

/**
 * Filtrage avancé des projets (cahier des charges §5.3) : région, type
 * d'ouvrage, statut, année et mot-clé. Les compteurs de chaque liste tiennent
 * compte des autres filtres actifs (recherche à facettes).
 * - `base` : sous-ensemble de projets affiché par la page (en cours, livrés…)
 * - `statuses` : statuts proposés (le filtre est masqué s'il n'y en a qu'un)
 * - `types` : types d'ouvrage proposés
 */
export default function ProjectExplorer({ base, statuses = [], types = Object.keys(projectTypes), idPrefix = 'pf', headingLevel = 'h3' }) {
  const [params, setParams] = useSearchParams()
  const f = Object.fromEntries(Object.entries(PARAMS).map(([k, p]) => [k, params.get(p) || '']))

  const set = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(PARAMS[key], value)
    else next.delete(PARAMS[key])
    next.delete('page')
    setParams(next, { replace: true, preventScrollReset: true })
  }
  const reset = () => {
    const next = new URLSearchParams(params)
    Object.values(PARAMS).forEach((p) => next.delete(p))
    next.delete('page')
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const list = useMemo(
    () =>
      base
        .filter((p) => matches(p, f))
        .sort((a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status] || (b.year || '0').localeCompare(a.year || '0')),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [base, f.region, f.type, f.status, f.year, f.q],
  )

  const count = (skip, test) => base.filter((p) => matches(p, f, skip) && test(p)).length
  const regionOpts = projectRegions
    .filter((r) => base.some((p) => p.regions.includes(r)))
    .map((r) => ({ value: r, label: r, count: count('region', (p) => p.regions.includes(r)) }))
  const typeOpts = types.map((ty) => ({ value: ty, label: tx(projectTypes[ty]), count: count('type', (p) => p.cat === ty) }))
  const statusOpts = statuses.map((s) => ({ value: s, label: tx(projectStatuses.find((x) => x.id === s).label), count: count('status', (p) => p.status === s) }))
  const yearOpts = projectYears
    .filter((y) => base.some((p) => p.year === y))
    .map((y) => ({ value: y, label: y, count: count('year', (p) => p.year === y) }))

  const active = Object.values(f).some(Boolean)
  const pager = usePagination(list, PER_PAGE)
  const top = useRef(null)

  return (
    <>
      <form className="filters" role="search" aria-label={t('filters.label')} onSubmit={(e) => e.preventDefault()}>
        <div className="filters__field filters__field--search">
          <label htmlFor={`${idPrefix}-q`}>{t('filters.keyword')}</label>
          <span className="search">
            <Icon name="MagnifyingGlass" size={20} />
            <input
              id={`${idPrefix}-q`}
              type="search"
              value={f.q}
              onChange={(e) => set('q', e.target.value)}
              placeholder={t('filters.keyword.placeholder')}
            />
          </span>
        </div>
        <Select id={`${idPrefix}-region`} label={t('filters.region')} all={t('filters.region.all')} value={f.region} onChange={(v) => set('region', v)} options={regionOpts} />
        {typeOpts.length > 1 && (
          <Select id={`${idPrefix}-type`} label={t('filters.type')} all={t('filters.type.all')} value={f.type} onChange={(v) => set('type', v)} options={typeOpts} />
        )}
        {statusOpts.length > 1 && (
          <Select id={`${idPrefix}-status`} label={t('filters.status')} all={t('filters.status.all')} value={f.status} onChange={(v) => set('status', v)} options={statusOpts} />
        )}
        <Select id={`${idPrefix}-year`} label={t('filters.year')} all={t('filters.year.all')} value={f.year} onChange={(v) => set('year', v)} options={yearOpts} />
      </form>

      <div className="filters__summary" ref={top}>
        <p className="results-count" aria-live="polite">
          {t('filters.results', { n: list.length })}
        </p>
        {active && (
          <button type="button" className="filters__reset" onClick={reset}>
            <Icon name="ArrowClockwise" size={16} weight="bold" /> {t('filters.reset')}
          </button>
        )}
      </div>

      {list.length ? (
        <>
          <Reveal key={`${JSON.stringify(f)}-${pager.page}`} className="project-grid" stagger={0.05}>
            {pager.items.map((p) => (
              <ProjectCard key={p.slug} project={p} headingLevel={headingLevel} />
            ))}
          </Reveal>
          <Pagination {...pager} anchorRef={top} />
        </>
      ) : (
        <div className="empty">
          <Icon name="Barricade" size={48} weight="light" />
          <h3>{t('filters.empty.title')}</h3>
          <p>{t('filters.empty.text')}</p>
          <Button onClick={reset} variant="dark" icon="ArrowClockwise">
            {t('filters.reset')}
          </Button>
        </div>
      )}
    </>
  )
}
