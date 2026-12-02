// Toutes les images locales, résolues par leur nom de fichier.
const all = import.meta.glob('../assets/img/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })
const galleries = import.meta.glob('../assets/img/gallery/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })

const FALLBACK = 'slide-roadtrip.jpg'

export const hasImg = (name) => Boolean(all[`../assets/img/${name}`])

export const img = (name, fallback = FALLBACK) =>
  all[`../assets/img/${name}`] || all[`../assets/img/${fallback}`] || all[`../assets/img/${FALLBACK}`]

/** Photos de la galerie d'un article d'origine (fichiers gallery/g-<id>-<n>). */
export const gallery = (id) =>
  Object.keys(galleries)
    .filter((k) => k.includes(`/g-${id}-`))
    .sort((a, b) => a.localeCompare(b, 'fr', { numeric: true }))
    .map((k) => galleries[k])
