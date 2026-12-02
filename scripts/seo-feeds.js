/* =========================================================================
   Plugin Vite : flux RSS, sitemap.xml et robots.txt générés à partir des
   données du site (src/data). Servis à la volée en développement, écrits
   dans dist/ lors du build. URL publique : VITE_SITE_URL (.env).
   ========================================================================= */
import fs from 'node:fs/promises'
import path from 'node:path'

const esc = (s = '') =>
  String(s).replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c])

const rfc822 = (iso) => (iso ? new Date(`${iso}T08:00:00Z`).toUTCString() : null)

function rss({ site, title, description, self, items }) {
  const body = items
    .map((it) =>
      [
        '    <item>',
        `      <title>${esc(it.title)}</title>`,
        `      <link>${esc(it.link)}</link>`,
        `      <guid isPermaLink="${it.permalink ? 'true' : 'false'}">${esc(it.guid || it.link)}</guid>`,
        it.date && `      <pubDate>${rfc822(it.date)}</pubDate>`,
        it.category && `      <category>${esc(it.category)}</category>`,
        `      <description>${esc(it.description)}</description>`,
        '    </item>',
      ]
        .filter(Boolean)
        .join('\n'),
    )
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(title)}</title>
    <link>${site}</link>
    <description>${esc(description)}</description>
    <language>fr</language>
    <atom:link href="${site}${self}" rel="self" type="application/rss+xml" />
${body}
  </channel>
</rss>
`
}

const STATIC_ROUTES = [
  '/',
  '/agence',
  '/agence/organisation',
  '/agence/mot-du-directeur-general',
  '/agence/representations',
  '/agence/conseils',
  '/reseau',
  '/sensibilisation',
  '/projets',
  '/realisations',
  '/appels-d-offres',
  '/actualites',
  '/mediatheque',
  '/documentation',
  '/archives',
  '/alertes',
  '/contact',
  '/plan-du-site',
  '/mentions-legales',
  '/confidentialite',
  '/cookies',
]

function sitemap(site, data) {
  const routes = [...STATIC_ROUTES, ...data.projects.map((p) => `/projets/${p.slug}`), ...data.news.map((n) => `/actualites/${n.slug}`)]
  const url = (r) => {
    const fr = site + r
    const en = site + '/en' + (r === '/' ? '' : r)
    const alt =
      `<xhtml:link rel="alternate" hreflang="fr" href="${fr}"/>` +
      `<xhtml:link rel="alternate" hreflang="en" href="${en}"/>` +
      `<xhtml:link rel="alternate" hreflang="x-default" href="${fr}"/>`
    return `  <url><loc>${fr}</loc>${alt}</url>\n  <url><loc>${en}</loc>${alt}</url>`
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${routes.map(url).join('\n')}
</urlset>
`
}

function build(site, data) {
  const catLabel = Object.fromEntries(data.tenderCategories.map((c) => [c.id, c.label]))
  const news = [...data.news].sort((a, b) => b.date.localeCompare(a.date))
  const tenders = [...data.tenders].sort((a, b) => (b.date || '0').localeCompare(a.date || '0'))
  return {
    'rss/actualites.xml': rss({
      site,
      self: '/rss/actualites.xml',
      title: 'AGEROUTE – Actualités',
      description: 'Chantiers, inaugurations, gouvernance et vie de l’Agence de Gestion des Routes.',
      items: news.map((n) => ({
        title: n.title,
        link: `${site}/actualites/${n.slug}`,
        permalink: true,
        date: n.date,
        category: n.tag,
        description: n.excerpt,
      })),
    }),
    'rss/appels-d-offres.xml': rss({
      site,
      self: '/rss/appels-d-offres.xml',
      title: 'AGEROUTE – Appels d’offres et avis',
      description: 'Avis d’appel d’offres, manifestations d’intérêt, avis de passation et résultats publiés par l’AGEROUTE.',
      items: tenders.map((a) => ({
        title: `[${catLabel[a.cat]}] ${a.ref} : ${a.title}`,
        link: a.file ? site + a.file : a.url,
        guid: `ageroute-avis-${a.id}`,
        date: a.date,
        category: catLabel[a.cat],
        description: a.text,
      })),
    }),
    'sitemap.xml': sitemap(site, data),
    'robots.txt': `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`,
  }
}

const TYPES = { xml: 'application/xml; charset=utf-8', txt: 'text/plain; charset=utf-8' }
const FILES = /^(rss\/[\w-]+\.xml|sitemap\.xml|robots\.txt)$/

export default function seoFeeds({ siteUrl }) {
  const site = (siteUrl || 'https://www.ageroute.ci').replace(/\/$/, '')
  let outDir = 'dist'
  let root = process.cwd()
  let isBuild = false
  return {
    name: 'ageroute-seo-feeds',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
      root = config.root
      isBuild = config.command === 'build'
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const file = req.url.split('?')[0].replace(/^\//, '')
        if (!FILES.test(file)) return next()
        try {
          const data = await server.ssrLoadModule('/src/data/site.js')
          const out = build(`http://localhost:${server.config.server.port}`, data)[file]
          if (!out) return next()
          res.setHeader('Content-Type', TYPES[file.split('.').pop()])
          res.end(out)
        } catch (e) {
          next(e)
        }
      })
    },
    async closeBundle() {
      // Vite appelle aussi closeBundle à l'arrêt du serveur de développement
      if (!isBuild) return
      // Chargement des données avec le résolveur de Vite (import.meta.glob, etc.)
      const { createServer } = await import('vite')
      const server = await createServer({
        root,
        configFile: false,
        logLevel: 'silent',
        appType: 'custom',
        server: { middlewareMode: true, hmr: false },
      })
      try {
        const data = await server.ssrLoadModule('/src/data/site.js')
        for (const [name, content] of Object.entries(build(site, data))) {
          const target = path.join(outDir, name)
          await fs.mkdir(path.dirname(target), { recursive: true })
          await fs.writeFile(target, content)
        }
        console.log(`\n  RSS, sitemap.xml et robots.txt générés pour ${site}`)
      } finally {
        await server.close()
      }
    },
  }
}
