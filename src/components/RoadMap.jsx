import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { sectionStates, projectStatuses } from '../data/site'
import { t, tx, basename } from '../i18n'

// Côte d'Ivoire (sud-ouest, nord-est)
const CI_BOUNDS = [
  [4.3, -8.65],
  [10.75, -2.45],
]

const TILES = import.meta.env.VITE_MAP_TILES_URL || 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
const TILES_ATTR = import.meta.env.VITE_MAP_TILES_ATTRIBUTION || '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
const ORTHO = import.meta.env.VITE_ORTHO_TILES_URL
const ORTHO_ATTR = import.meta.env.VITE_ORTHO_TILES_ATTRIBUTION || 'Orthophotos © AGEROUTE'

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const statusLabel = Object.fromEntries(projectStatuses.map((s) => [s.id, s.label]))

/**
 * Carte Leaflet du réseau : tronçons cliquables (`sections`) et/ou marqueurs
 * de projets (`projects`). La sélection est pilotée par le parent
 * (`selected`, `onSelect`) pour rester synchronisée avec la liste accessible.
 */
export default function RoadMap({ sections = [], projects = [], selected, onSelect, label, height }) {
  const el = useRef(null)
  const mapRef = useRef(null)
  const layers = useRef({ sections: null, projects: null, lines: new Map() })
  const navigate = useNavigate()
  const onSelectRef = useRef(onSelect)
  onSelectRef.current = onSelect

  // Création de la carte (une seule fois)
  useEffect(() => {
    const map = L.map(el.current, {
      scrollWheelZoom: false,
      maxBounds: [
        [2.5, -11],
        [12.5, 0],
      ],
      minZoom: 6,
      zoomSnap: 0.25,
    })
    map.fitBounds(CI_BOUNDS)
    const plan = L.tileLayer(TILES, { attribution: TILES_ATTR, maxZoom: 18 }).addTo(map)
    if (ORTHO) {
      const ortho = L.tileLayer(ORTHO, { attribution: ORTHO_ATTR, maxZoom: 21 })
      L.control.layers({ [t('map.layer.plan')]: plan, [t('map.layer.ortho')]: ortho }, null, { position: 'topright' }).addTo(map)
    }
    // Activer le zoom à la molette seulement après un clic : la page reste défilable
    map.once('focus', () => map.scrollWheelZoom.enable())
    map.on('click', () => map.scrollWheelZoom.enable())

    // Liens internes des info-bulles : navigation sans rechargement
    const onClick = (e) => {
      const a = e.target.closest('a[data-to]')
      if (!a) return
      e.preventDefault()
      navigate(a.dataset.to)
    }
    el.current.addEventListener('click', onClick)
    const node = el.current
    mapRef.current = map
    return () => {
      node.removeEventListener('click', onClick)
      map.remove()
      mapRef.current = null
    }
  }, [navigate])

  // Tronçons
  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    layers.current.sections?.remove()
    layers.current.lines = new Map()
    const group = L.layerGroup()
    sections.forEach((s) => {
      const color = sectionStates[s.state]?.color || '#134980'
      const weight = s.kind === 'autoroute' ? 6 : 4
      const casing = L.polyline(s.path, { color: '#ffffff', weight: weight + 4, opacity: 0.9, interactive: false })
      const line = L.polyline(s.path, {
        color,
        weight,
        opacity: 0.95,
        dashArray: s.kind === 'terre' ? '8 8' : null,
        lineCap: 'round',
        interactive: false,
      })
      // Zone de clic élargie, invisible, pour viser facilement un tracé fin
      const hit = L.polyline(s.path, { color: '#000', weight: 18, opacity: 0, className: 'netmap__hit' })
      hit.bindTooltip(`<strong>${esc(s.id)}</strong> ${esc(s.name)}`, { sticky: true, direction: 'top', className: 'netmap__tip' })
      hit.on('click', (e) => {
        L.DomEvent.stopPropagation(e)
        onSelectRef.current?.(s.id)
      })
      group.addLayer(casing).addLayer(line).addLayer(hit)
      layers.current.lines.set(s.id, { line, casing, weight })
    })
    group.addTo(map)
    layers.current.sections = group
  }, [sections])

  // Projets
  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    layers.current.projects?.remove()
    const group = L.layerGroup()
    projects
      .filter((p) => p.coords)
      .forEach((p) => {
        const marker = L.circleMarker(p.coords, {
          radius: 7,
          color: '#ffffff',
          weight: 2,
          fillColor: p.done ? '#134980' : '#ff7b04',
          fillOpacity: 1,
        })
        const href = `${basename === '/' ? '' : basename}/projets/${p.slug}`
        marker.bindPopup(
          `<div class="netmap__pop"><span class="netmap__pop-tag">${esc(tx(statusLabel[p.status]))}</span>` +
            `<strong>${esc(p.title)}</strong><span>${esc(p.location)}</span>` +
            `<a href="${href}" data-to="/projets/${p.slug}">${esc(t('project.see'))} →</a></div>`,
        )
        group.addLayer(marker)
      })
    group.addTo(map)
    layers.current.projects = group
  }, [projects])

  // Mise en évidence du tronçon sélectionné
  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    layers.current.lines.forEach(({ line, casing, weight }, id) => {
      const on = id === selected
      line.setStyle({ weight: on ? weight + 3 : weight, opacity: selected && !on ? 0.45 : 0.95 })
      casing.setStyle({ weight: on ? weight + 9 : weight + 4, color: on ? '#0b2a4a' : '#ffffff' })
      if (on) {
        casing.bringToFront()
        line.bringToFront()
      }
    })
    const target = selected && sections.find((s) => s.id === selected)
    if (target) map.flyToBounds(L.polyline(target.path).getBounds(), { padding: [60, 60], maxZoom: 10, duration: 0.6 })
  }, [selected, sections])

  return <div ref={el} className="netmap__canvas" role="region" aria-label={label || t('map.label')} style={height ? { height } : undefined} />
}
