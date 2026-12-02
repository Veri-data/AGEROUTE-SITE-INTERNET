import { useSearchParams } from 'react-router-dom'

/**
 * Pagination synchronisée avec le paramètre d'URL ?page= : la page consultée
 * reste partageable. Les filtres doivent retirer ce paramètre (retour page 1).
 */
export default function usePagination(items, perPage) {
  const [params] = useSearchParams()
  const pages = Math.max(1, Math.ceil(items.length / perPage))
  const raw = parseInt(params.get('page'), 10)
  const page = Number.isFinite(raw) ? Math.min(Math.max(raw, 1), pages) : 1
  const start = (page - 1) * perPage

  const searchFor = (n) => {
    const next = new URLSearchParams(params)
    if (n > 1) next.set('page', String(n))
    else next.delete('page')
    const s = next.toString()
    return s ? `?${s}` : ''
  }

  return {
    page,
    pages,
    items: items.slice(start, start + perPage),
    from: items.length ? start + 1 : 0,
    to: Math.min(start + perPage, items.length),
    total: items.length,
    searchFor,
  }
}
