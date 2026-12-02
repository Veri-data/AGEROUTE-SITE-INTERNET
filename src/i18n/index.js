/* =========================================================================
   Internationalisation (français / anglais)
   La langue est portée par l'URL : /… en français, /en/… en anglais.
   Elle ne change qu'au rechargement de la page : t() et tx() sont donc de
   simples fonctions, utilisables partout (composants, données, utilitaires).
   ========================================================================= */
import fr from './fr'
import en from './en'

export const LANGS = {
  fr: { code: 'fr', short: 'FR', label: 'Français', locale: 'fr-FR', ogLocale: 'fr_CI', base: '' },
  en: { code: 'en', short: 'EN', label: 'English', locale: 'en-GB', ogLocale: 'en_GB', base: '/en' },
}

const EN_PREFIX = /^\/en(?=\/|$)/

const detect = () => (typeof window !== 'undefined' && EN_PREFIX.test(window.location.pathname) ? 'en' : 'fr')

export const lang = detect()
export const locale = LANGS[lang].locale
/** Préfixe d'URL passé au routeur (basename). */
export const basename = LANGS[lang].base || '/'

const dicts = { fr, en }

/**
 * Libellé d'interface. Repli sur le français, puis sur la clé elle-même.
 * `vars` remplace les jetons {nom} : t('search.count', { n: 3 }).
 */
export function t(key, vars) {
  let s = dicts[lang][key] ?? dicts.fr[key] ?? key
  if (typeof s === 'function') s = s(vars || {})
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] ?? m))
  return s
}

/**
 * Contenu traduisible : accepte une chaîne (affichée telle quelle) ou un
 * objet { fr, en }. Permet de traduire les données au fil de l'eau.
 */
export function tx(value) {
  if (value && typeof value === 'object' && !Array.isArray(value) && 'fr' in value) return value[lang] ?? value.fr
  return value
}

/** Chemin courant sans préfixe de langue. */
export function currentPath() {
  if (typeof window === 'undefined') return '/'
  const { pathname, search, hash } = window.location
  return (pathname.replace(EN_PREFIX, '') || '/') + search + hash
}

/** URL de la page courante dans une autre langue. */
export function hrefFor(target, path = currentPath()) {
  const base = LANGS[target].base
  return base + (path === '/' && base ? '' : path)
}

export function switchLang(target) {
  if (target === lang) return
  window.location.assign(hrefFor(target))
}

/** Met à jour <html lang> et les liens hreflang pour la page affichée. */
export function syncDocumentLang(pathname) {
  if (typeof document === 'undefined') return
  document.documentElement.lang = lang
  const og = document.querySelector('meta[property="og:locale"]')
  if (og) og.setAttribute('content', LANGS[lang].ogLocale)
  const origin = window.location.origin
  for (const code of [...Object.keys(LANGS), 'x-default']) {
    let link = document.head.querySelector(`link[rel="alternate"][hreflang="${code}"]`)
    if (!link) {
      link = document.createElement('link')
      link.rel = 'alternate'
      link.hreflang = code
      document.head.appendChild(link)
    }
    link.href = origin + hrefFor(code === 'x-default' ? 'fr' : code, pathname)
  }
}
