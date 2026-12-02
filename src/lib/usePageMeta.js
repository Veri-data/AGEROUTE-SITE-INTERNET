import { useEffect } from 'react'

const SUFFIX = 'AGEROUTE – Agence de Gestion des Routes'

/**
 * Titre d'onglet et meta description propres à chaque page.
 */
export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${SUFFIX}` : SUFFIX
    if (description) {
      const meta = document.querySelector('meta[name="description"]')
      if (meta) meta.setAttribute('content', description)
    }
  }, [title, description])
}
