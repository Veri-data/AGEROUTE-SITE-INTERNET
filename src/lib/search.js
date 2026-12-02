/* =========================================================================
   Recherche globale : index en mémoire, insensible aux accents et à la casse.
   Couvre les rubriques, projets, actualités, avis, documents, vidéos et
   tronçons de la carte. Les suggestions s'affichent dès la 2e lettre.
   ========================================================================= */
import { useSyncExternalStore } from 'react'
import {
  nav,
  projects,
  projectTypes,
  news,
  tenders,
  tenderCategories,
  documents,
  videos,
  roadSections,
  sectionKinds,
  formatDate,
} from '../data/site'
import { t, tx } from '../i18n'

/** Ordre d'affichage des groupes de résultats. */
export const SEARCH_TYPES = ['page', 'projet', 'actualite', 'avis', 'document', 'troncon', 'video']

export const TYPE_ICONS = {
  page: 'Compass',
  projet: 'Crane',
  actualite: 'Newspaper',
  avis: 'Gavel',
  document: 'FileText',
  troncon: 'RoadHorizon',
  video: 'VideoCamera',
}

/** Un caractère source = un caractère normalisé : les positions restent alignées pour le surlignage. */
const normChar = (c) => {
  if (c === '‑' || c === '–' || c === '—') return '-'
  if (c === '’' || c === '‘') return "'"
  if (c === 'œ') return 'o'
  if (c === 'æ') return 'a'
  const n = c.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  return n.length === 1 ? n : c.toLowerCase().slice(0, 1) || ' '
}
export const normalize = (s = '') => Array.from(String(s), normChar).join('')

const tokenize = (q) => normalize(q).split(/[\s,;:/()«»"'-]+/).filter((w) => w.length > 0)

const extraPages = [
  { label: { fr: 'Accueil', en: 'Home' }, to: '/' },
  { label: { fr: 'Médiathèque', en: 'Media library' }, to: '/mediatheque' },
  { label: { fr: 'Abonnement aux alertes', en: 'Alert subscription' }, to: '/alertes', desc: { fr: 'Recevoir les appels d’offres et les actualités', en: 'Receive tenders and news' } },
  { label: { fr: 'Plan du site', en: 'Sitemap' }, to: '/plan-du-site' },
  { label: { fr: 'Mentions légales', en: 'Legal notice' }, to: '/mentions-legales' },
  { label: { fr: 'Politique de confidentialité', en: 'Privacy policy' }, to: '/confidentialite' },
  { label: { fr: 'Gestion des cookies', en: 'Cookie management' }, to: '/cookies' },
]

let index = null

function buildIndex() {
  const tenderCat = Object.fromEntries(tenderCategories.map((c) => [c.id, c.label]))
  const entries = []
  const push = (e) => entries.push({ ...e, nTitle: normalize(e.title), nText: normalize(e.text || '') })

  const pages = [...nav.flatMap((n) => (n.children ? n.children : [n])), ...extraPages]
  pages.forEach((p) =>
    push({
      type: 'page',
      title: tx(p.label),
      text: tx(p.desc) || '',
      meta: '',
      to: p.to,
      href: p.href,
    }),
  )

  projects.forEach((p) =>
    push({
      type: 'projet',
      title: p.title,
      text: [p.subtitle, p.location, p.regions.join(' '), p.excerpt, tx(projectTypes[p.cat]), p.year].filter(Boolean).join(' · '),
      meta: `${tx(projectTypes[p.cat])} · ${p.location}`,
      to: `/projets/${p.slug}`,
      image: p.image,
    }),
  )

  news.forEach((n) =>
    push({
      type: 'actualite',
      title: n.title,
      text: `${n.tag} ${n.excerpt}`,
      meta: `${n.tag} · ${formatDate(n.date)}`,
      to: `/actualites/${n.slug}`,
      image: n.image,
      date: n.date,
    }),
  )

  tenders.forEach((a) =>
    push({
      type: 'avis',
      title: a.title,
      text: `${a.ref} ${a.text} ${tenderCat[a.cat]}`,
      meta: [tenderCat[a.cat], a.ref, a.date && formatDate(a.date)].filter(Boolean).join(' · '),
      href: a.url,
      date: a.date,
    }),
  )

  documents.forEach((d) =>
    push({
      type: 'document',
      title: d.title,
      text: d.cat,
      meta: [d.cat, d.date && formatDate(d.date)].filter(Boolean).join(' · '),
      href: d.file || d.url,
      date: d.date,
    }),
  )

  roadSections.forEach((s) =>
    push({
      type: 'troncon',
      title: s.name,
      text: `${s.id} ${tx(sectionKinds[s.kind].label)} ${s.regions.join(' ')} ${tx(s.works)}`,
      meta: `${s.id} · ${tx(sectionKinds[s.kind].label)}`,
      to: `/reseau?troncon=${s.id}#carte`,
    }),
  )

  videos.forEach((v) =>
    push({
      type: 'video',
      title: v.title,
      text: v.tag,
      meta: v.tag,
      href: v.url,
    }),
  )

  return entries
}

/** Résultats triés par pertinence. Tous les mots saisis doivent être trouvés. */
export function search(query, { type, limit } = {}) {
  const tokens = tokenize(query)
  if (!tokens.length) return []
  if (!index) index = buildIndex()
  const phrase = normalize(query.trim())
  const results = []
  for (const e of index) {
    if (type && e.type !== type) continue
    let score = 0
    let ok = true
    for (const tk of tokens) {
      const inTitle = e.nTitle.indexOf(tk)
      if (inTitle >= 0) {
        const wordStart = inTitle === 0 || /[\s,'(-]/.test(e.nTitle[inTitle - 1])
        score += wordStart ? 6 : 3
      } else if (e.nText.includes(tk)) {
        score += 1
      } else {
        ok = false
        break
      }
    }
    if (!ok) continue
    if (e.nTitle.startsWith(phrase)) score += 8
    else if (e.nTitle.includes(phrase)) score += 4
    if (e.type === 'page') score += 2
    results.push({ ...e, score })
  }
  results.sort((a, b) => b.score - a.score || (b.date || '').localeCompare(a.date || ''))
  return limit ? results.slice(0, limit) : results
}

/** Découpe un titre en segments { text, hit } pour surligner les mots trouvés. */
export function highlight(title, query) {
  const tokens = tokenize(query).filter((w) => w.length > 1)
  if (!tokens.length) return [{ text: title, hit: false }]
  const n = normalize(title)
  const marks = new Array(title.length).fill(false)
  tokens.forEach((tk) => {
    let i = n.indexOf(tk)
    while (i >= 0) {
      for (let j = i; j < i + tk.length; j++) marks[j] = true
      i = n.indexOf(tk, i + tk.length)
    }
  })
  const out = []
  let cur = { text: '', hit: marks[0] }
  Array.from(title).forEach((c, i) => {
    if (marks[i] !== cur.hit) {
      if (cur.text) out.push(cur)
      cur = { text: '', hit: marks[i] }
    }
    cur.text += c
  })
  if (cur.text) out.push(cur)
  return out
}

export const typeLabel = (type, plural = false) => t(`search.type.${type}${plural ? '.plural' : ''}`)

/* ---- Ouverture de la fenêtre de recherche depuis n'importe quel composant ---- */
const listeners = new Set()
let open = false
const emit = () => listeners.forEach((l) => l())

export function openSearch() {
  open = true
  emit()
}
export function closeSearch() {
  open = false
  emit()
}
export function useSearchOpen() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => open,
    () => open,
  )
}
