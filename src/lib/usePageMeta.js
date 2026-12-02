import { useEffect } from 'react'
import { t } from '../i18n'

/**
 * Titre d'onglet et meta description propres à chaque page.
 */
export default function usePageMeta(title, description) {
  useEffect(() => {
    const suffix = t('meta.suffix')
    document.title = title ? `${title} | ${suffix}` : suffix
    if (description) {
      const meta = document.querySelector('meta[name="description"]')
      if (meta) meta.setAttribute('content', description)
    }
  }, [title, description])
}
