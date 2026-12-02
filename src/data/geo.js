/* =========================================================================
   Données géographiques de la carte interactive du réseau
   -------------------------------------------------------------------------
   TRACÉS INDICATIFS : chaque tronçon relie les principales localités qu'il
   dessert. Les longueurs, coûts et états proviennent des publications de
   l'AGEROUTE (axes prioritaires, fiches projets, avis). Pour la mise en
   production, remplacer `roadSections` par l'export GeoJSON de la Banque de
   Données Routières / du SIG AGEROUTE (voir VITE_TRONCONS_URL dans .env.example).
   Coordonnées au format [latitude, longitude].
   ========================================================================= */

const A = 'District d’Abidjan'
const Y = 'District de Yamoussoukro'

export const sectionKinds = {
  autoroute: { label: { fr: 'Autoroute', en: 'Motorway' } },
  revetue: { label: { fr: 'Route revêtue', en: 'Paved road' } },
  terre: { label: { fr: 'Route en terre', en: 'Earth road' } },
}

export const sectionStates = {
  service: { label: { fr: 'En service', en: 'In service' }, color: '#134980' },
  renforcer: { label: { fr: 'Axe prioritaire à renforcer', en: 'Priority section to strengthen' }, color: '#e06600' },
  travaux: { label: { fr: 'Travaux en cours', en: 'Works in progress' }, color: '#ff7b04' },
  programme: { label: { fr: 'Aménagement programmé', en: 'Upgrade planned' }, color: '#428dc9' },
}

const RENFORCER = {
  fr: 'Axe revêtu prioritaire : la couche de roulement a dépassé sa durée de vie et doit être renforcée.',
  en: 'Priority paved section: the wearing course has exceeded its design life and must be strengthened.',
}
const NATIONAL = { fr: 'Axe revêtu du réseau national, en service.', en: 'Paved national road, in service.' }

/**
 * `length` : linéaire publié (km). S'il manque, la carte affiche une longueur
 * calculée sur le tracé indicatif, précédée de « ≈ ».
 */
export const roadSections = [
  {
    id: 'T01',
    name: 'Autoroute du Nord : Abidjan, Singrobo',
    kind: 'autoroute',
    state: 'service',
    length: 140,
    regions: [A, 'Agnéby‑Tiassa'],
    works: { fr: 'Première section de l’autoroute du Nord, achevée en 1982.', en: 'First section of the Northern Motorway, completed in 1982.' },
    project: 'autoroute-du-nord-singrobo-yamoussoukro',
    path: [[5.37, -4.05], [5.47, -4.13], [5.56, -4.25], [5.69, -4.45], [5.86, -4.77], [6.08, -4.92]],
  },
  {
    id: 'T02',
    name: 'Autoroute du Nord : Singrobo, Yamoussoukro',
    kind: 'autoroute',
    state: 'service',
    length: 86,
    regions: ['Agnéby‑Tiassa', 'Bélier', Y],
    works: { fr: 'Inaugurée le 11 décembre 2013 : 86 km réalisés en trois lots.', en: 'Opened on 11 December 2013: 86 km built in three lots.' },
    project: 'autoroute-du-nord-singrobo-yamoussoukro',
    path: [[6.08, -4.92], [6.3, -4.98], [6.53, -5.05], [6.7, -5.17], [6.8, -5.26]],
  },
  {
    id: 'T03',
    name: 'Voie express Abidjan, Grand‑Bassam',
    kind: 'autoroute',
    state: 'service',
    length: 42,
    regions: [A, 'Sud‑Comoé'],
    works: { fr: 'Ouverte le 14 septembre 2015 : voies express et autoroute en 2 x 3 voies.', en: 'Opened on 14 September 2015: 2 x 3-lane expressway and motorway.' },
    project: 'voie-express-abidjan-grand-bassam',
    path: [[5.257, -3.936], [5.24, -3.88], [5.225, -3.8], [5.205, -3.74]],
  },
  {
    id: 'T04',
    name: 'Yamoussoukro, Tiébissou, Bouaké',
    kind: 'revetue',
    state: 'renforcer',
    length: 96,
    cost: '14,4 Mds F CFA',
    regions: [Y, 'Bélier', 'Gbêkê'],
    works: {
      fr: 'Axe revêtu prioritaire à renforcer. L’autoroute Yamoussoukro, Tiébissou, Bouaké est en construction en parallèle.',
      en: 'Priority paved section to strengthen. The Yamoussoukro–Tiébissou–Bouaké motorway is being built alongside.',
    },
    project: 'pont-riviere-kan',
    path: [[6.82, -5.28], [7.0, -5.24], [7.16, -5.23], [7.42, -5.13], [7.69, -5.03]],
  },
  {
    id: 'T05',
    name: 'Bouaké, Katiola, Ferkessédougou, Ouangolodougou',
    kind: 'revetue',
    state: 'renforcer',
    length: 276,
    cost: '41,4 Mds F CFA',
    regions: ['Gbêkê', 'Hambol', 'Tchologo'],
    works: RENFORCER,
    path: [[7.69, -5.03], [7.9, -5.07], [8.14, -5.1], [8.43, -5.2], [8.66, -5.29], [9.1, -5.25], [9.59, -5.2], [9.97, -5.15]],
  },
  {
    id: 'T06',
    name: 'La Côtière',
    kind: 'revetue',
    state: 'renforcer',
    length: 480,
    cost: '72 Mds F CFA',
    regions: [A, 'Grands‑Ponts', 'Gbôklé', 'San‑Pédro'],
    works: RENFORCER,
    path: [[5.35, -4.09], [5.32, -4.26], [5.33, -4.38], [5.27, -4.62], [5.22, -5.0], [5.1, -5.3], [5.08, -5.57], [4.98, -5.85], [4.95, -6.09], [4.85, -6.35], [4.75, -6.64]],
  },
  {
    id: 'T07',
    name: 'Agnibilékro, Tanda, Bondoukou',
    kind: 'revetue',
    state: 'renforcer',
    length: 140,
    cost: '21 Mds F CFA',
    regions: ['Indénié‑Djuablin', 'Gontougo'],
    works: RENFORCER,
    path: [[7.13, -3.2], [7.5, -3.2], [7.8, -3.17], [8.04, -2.8]],
  },
  {
    id: 'T08',
    name: 'Toumodi, Oumé',
    kind: 'revetue',
    state: 'renforcer',
    length: 65,
    cost: '9,75 Mds F CFA',
    regions: ['Bélier', 'Gôh'],
    works: RENFORCER,
    path: [[6.55, -5.02], [6.47, -5.22], [6.38, -5.42]],
  },
  {
    id: 'T09',
    name: 'Toumodi, Dimbokro',
    kind: 'revetue',
    state: 'renforcer',
    length: 42,
    cost: '6,3 Mds F CFA',
    regions: ['Bélier', 'N’Zi'],
    works: RENFORCER,
    path: [[6.55, -5.02], [6.6, -4.87], [6.65, -4.71]],
  },
  {
    id: 'T10',
    name: 'Pont Comoé, Abengourou, Agnibilékro',
    kind: 'revetue',
    state: 'service',
    length: 87,
    regions: ['Indénié‑Djuablin'],
    works: { fr: 'Renforcée et inaugurée le 3 décembre 2016 (don de l’Union européenne).', en: 'Strengthened and opened on 3 December 2016 (European Union grant).' },
    project: 'route-comoe-abengourou-agnibilekro',
    path: [[6.65, -3.7], [6.73, -3.49], [6.93, -3.33], [7.13, -3.2]],
  },
  {
    id: 'T11',
    name: 'Boundiali, Tengréla, frontière du Mali',
    kind: 'revetue',
    state: 'service',
    length: 124,
    regions: ['Bagoué'],
    works: { fr: 'Bitumée et inaugurée le 8 décembre 2016 : corridor communautaire CU21.', en: 'Paved and opened on 8 December 2016: CU21 community corridor.' },
    project: 'route-boundiali-tengrela',
    path: [[9.52, -6.49], [9.89, -6.41], [10.2, -6.42], [10.49, -6.41], [10.66, -6.38]],
  },
  {
    id: 'T12',
    name: 'Katiola, Dabakala',
    kind: 'revetue',
    state: 'travaux',
    length: 81,
    regions: ['Hambol'],
    works: { fr: 'Renforcement de 81 km de route et de 10 km de voiries urbaines.', en: 'Strengthening of 81 km of road and 10 km of urban streets.' },
    project: 'route-katiola-dabakala',
    path: [[8.14, -5.1], [8.22, -4.9], [8.29, -4.7], [8.36, -4.43]],
  },
  {
    id: 'T13',
    name: 'Séguéla, Mankono',
    kind: 'revetue',
    state: 'service',
    length: 55.5,
    regions: ['Worodougou', 'Béré'],
    works: { fr: 'Axe autrefois impraticable, bitumé sur 55,5 km.', en: 'Formerly impassable, now paved over 55.5 km.' },
    project: 'route-seguela-mankono',
    path: [[7.96, -6.67], [8.0, -6.43], [8.06, -6.19]],
  },
  {
    id: 'T14',
    name: 'Thomasset, Azaguié, Agboville',
    kind: 'revetue',
    state: 'travaux',
    length: 50.5,
    regions: ['Agnéby‑Tiassa'],
    works: { fr: 'Renforcement dans le cadre du PND : 96 % d’avancement publié en novembre 2022.', en: 'Strengthening under the National Development Plan: 96% progress reported in November 2022.' },
    project: 'route-thomasset-agboville',
    path: [[5.55, -4.07], [5.63, -4.08], [5.78, -4.15], [5.93, -4.21]],
  },
  {
    id: 'T15',
    name: 'Route de Tiapoum',
    kind: 'revetue',
    state: 'travaux',
    length: 33.5,
    regions: ['Sud‑Comoé'],
    works: { fr: 'Route nouvelle : plus de 97 % d’avancement publié en novembre 2022.', en: 'New road: over 97% progress reported in November 2022.' },
    project: 'route-de-tiapoum',
    path: [[5.29, -2.8], [5.21, -2.92], [5.14, -3.02]],
  },
  {
    id: 'T16',
    name: 'Korhogo, Sinématiali, Ferkessédougou',
    kind: 'revetue',
    state: 'programme',
    regions: ['Poro', 'Tchologo'],
    works: { fr: 'Projet de renforcement de la route, présenté dans la série « Bon à savoir ».', en: 'Road strengthening project, presented in the “Good to know” series.' },
    path: [[9.46, -5.63], [9.58, -5.38], [9.59, -5.2]],
  },
  {
    id: 'T17',
    name: 'Zuénoula, Toubalo, Mankono (PDZTA‑2)',
    kind: 'terre',
    state: 'programme',
    length: 75,
    regions: ['Marahoué', 'Béré'],
    works: {
      fr: 'Aménagement des routes Zuénoula, Toubalo, PK36 (36 km) et PK36, Mankono (39 km) : missions de contrôle en cours de recrutement (avril 2026).',
      en: 'Upgrade of the Zuénoula–Toubalo–PK36 (36 km) and PK36–Mankono (39 km) roads: supervision consultants being recruited (April 2026).',
    },
    path: [[7.43, -6.05], [7.7, -6.1], [8.06, -6.19]],
  },
  {
    id: 'T18',
    name: 'Yakassé‑Attobrou, Bettié',
    kind: 'terre',
    state: 'programme',
    regions: ['La Mé', 'Indénié‑Djuablin'],
    works: { fr: 'Projet d’aménagement et de bitumage : liste restreinte des consultants publiée en mai 2025.', en: 'Upgrade and paving project: consultant shortlist published in May 2025.' },
    path: [[6.18, -3.65], [6.12, -3.53], [6.07, -3.41]],
  },
  {
    id: 'T19',
    name: 'Béoumi, Kounahiri',
    kind: 'terre',
    state: 'service',
    length: 32,
    regions: ['Gbêkê', 'Béré'],
    works: { fr: 'Route reprofilée et rechargée, avec 26 ouvrages hydrauliques et deux ponts.', en: 'Road reshaped and regravelled, with 26 drainage structures and two bridges.' },
    project: 'pont-de-beoumi',
    path: [[7.67, -5.58], [7.73, -5.71], [7.79, -5.84]],
  },
  {
    id: 'T20',
    name: 'Yamoussoukro, Bouaflé, Daloa',
    kind: 'revetue',
    state: 'service',
    regions: [Y, 'Marahoué', 'Haut‑Sassandra'],
    works: NATIONAL,
    project: 'pont-de-bouafle',
    path: [[6.82, -5.28], [6.99, -5.74], [6.88, -6.45]],
  },
  {
    id: 'T21',
    name: 'Daloa, Duékoué, Man',
    kind: 'revetue',
    state: 'service',
    regions: ['Haut‑Sassandra', 'Guémon', 'Tonkpi'],
    works: NATIONAL,
    path: [[6.88, -6.45], [6.8, -6.9], [6.74, -7.35], [7.1, -7.45], [7.41, -7.55]],
  },
  {
    id: 'T22',
    name: 'Duékoué, Guiglo',
    kind: 'revetue',
    state: 'service',
    regions: ['Guémon', 'Cavally'],
    works: NATIONAL,
    project: 'pont-de-guiglo',
    path: [[6.74, -7.35], [6.54, -7.49]],
  },
  {
    id: 'T23',
    name: 'San Pedro, Soubré, Issia, Daloa',
    kind: 'revetue',
    state: 'service',
    regions: ['San‑Pédro', 'Nawa', 'Haut‑Sassandra'],
    works: NATIONAL,
    path: [[4.75, -6.64], [5.2, -6.62], [5.79, -6.61], [6.49, -6.59], [6.88, -6.45]],
  },
  {
    id: 'T24',
    name: 'Abidjan, Adzopé, Akoupé, Pont Comoé',
    kind: 'revetue',
    state: 'service',
    regions: [A, 'La Mé'],
    works: NATIONAL,
    project: 'pont-d-aniassue',
    path: [[5.4, -3.98], [5.65, -3.9], [6.11, -3.86], [6.38, -3.89], [6.65, -3.7]],
  },
  {
    id: 'T25',
    name: 'Grand‑Bassam, Aboisso, Noé',
    kind: 'revetue',
    state: 'service',
    regions: ['Sud‑Comoé'],
    works: NATIONAL,
    path: [[5.205, -3.74], [5.27, -3.6], [5.47, -3.21], [5.29, -2.8]],
  },
  {
    id: 'T26',
    name: 'Korhogo, Boundiali',
    kind: 'revetue',
    state: 'service',
    regions: ['Poro', 'Bagoué'],
    works: NATIONAL,
    path: [[9.46, -5.63], [9.5, -6.05], [9.52, -6.49]],
  },
  {
    id: 'T27',
    name: 'Séguéla, Vavoua, Daloa',
    kind: 'revetue',
    state: 'service',
    regions: ['Worodougou', 'Haut‑Sassandra'],
    works: NATIONAL,
    path: [[7.96, -6.67], [7.38, -6.48], [6.88, -6.45]],
  },
]

/** Position indicative des projets (marqueurs de la carte). */
export const projectCoords = {
  'pont-henri-konan-bedie': [5.307, -3.985],
  'pont-de-jacqueville': [5.22, -4.41],
  'pont-de-bouafle': [6.99, -5.75],
  'pont-d-aniassue': [6.65, -3.7],
  'pont-de-guiglo': [6.54, -7.49],
  'pont-riviere-kan': [7.35, -5.15],
  'echangeur-vge': [5.297, -3.988],
  'echangeur-carrefour-akwaba': [5.257, -3.936],
  'echangeur-riviera-2': [5.355, -3.965],
  'echangeurs-boulevard-germain-koffi-gadeau': [5.362, -3.948],
  'rond-point-gendarmerie-abobo': [5.425, -4.022],
  'rond-point-mairie-abobo': [5.415, -4.017],
  'voie-express-abidjan-grand-bassam': [5.23, -3.85],
  'autoroute-du-nord-singrobo-yamoussoukro': [6.45, -5.03],
  'voie-express-abobo-anyama': [5.47, -4.04],
  'route-comoe-abengourou-agnibilekro': [6.73, -3.49],
  'route-boundiali-tengrela': [10.0, -6.42],
  'prolongement-boulevard-germain-koffi-gadeau': [5.36, -3.9],
  'route-katiola-dabakala': [8.25, -4.8],
  'voirie-de-sakassou': [7.454, -5.292],
  'reprofilage-bongouanou': [6.65, -4.2],
  'autoroute-du-nord-darakokaha-timorokaha': [9.35, -5.55],
  'pont-de-beoumi': [7.67, -5.6],
  'pont-de-bassawa': [7.98, -4.3],
  'quatrieme-pont-abidjan': [5.345, -4.035],
  'pont-de-doumbaro': [5.84, -5.36],
  'pont-de-kassigue': [5.95, -4.28],
  'echangeur-amitie-ivoiro-japonaise': [5.3, -4.0],
  'echangeur-de-la-palmeraie': [5.37, -3.94],
  'echangeur-feh-kesse': [5.355, -3.89],
  'autoroute-peripherique-y4': [5.42, -4.1],
  'route-thomasset-agboville': [5.75, -4.12],
  'route-de-tiapoum': [5.2, -2.9],
  'traversee-de-bouake': [7.69, -5.03],
  'route-seguela-mankono': [8.01, -6.43],
}

/** Longueur d'un tracé en km (formule de haversine). Accepte un tracé multiple. */
export function pathLength(path) {
  if (Array.isArray(path[0]?.[0])) return path.reduce((km, p) => km + pathLength(p), 0)
  const R = 6371
  const rad = (d) => (d * Math.PI) / 180
  let km = 0
  for (let i = 1; i < path.length; i++) {
    const [la1, lo1] = path[i - 1]
    const [la2, lo2] = path[i]
    const a = Math.sin(rad(la2 - la1) / 2) ** 2 + Math.cos(rad(la1)) * Math.cos(rad(la2)) * Math.sin(rad(lo2 - lo1) / 2) ** 2
    km += 2 * R * Math.asin(Math.sqrt(a))
  }
  return km
}

/**
 * Conversion d'un export GeoJSON (BDR / SIG) au format des tronçons.
 * Propriétés reconnues : id, name (ou nom), kind (autoroute | revetue | terre),
 * state (service | renforcer | travaux | programme), length (km), cost,
 * regions (tableau ou texte séparé par des virgules), works, project (slug).
 */
export function sectionsFromGeoJSON(fc) {
  return (fc?.features || [])
    .filter((f) => /LineString$/.test(f.geometry?.type || ''))
    .map((f, i) => {
      const p = f.properties || {}
      const lines = f.geometry.type === 'LineString' ? [f.geometry.coordinates] : f.geometry.coordinates
      const paths = lines.map((l) => l.map(([lng, lat]) => [lat, lng]))
      return {
        id: String(p.id ?? p.code ?? `T${String(i + 1).padStart(2, '0')}`),
        name: p.name ?? p.nom ?? `Tronçon ${i + 1}`,
        kind: sectionKinds[p.kind] ? p.kind : 'revetue',
        state: sectionStates[p.state] ? p.state : 'service',
        length: p.length ? Number(p.length) : undefined,
        cost: p.cost,
        regions: Array.isArray(p.regions) ? p.regions : String(p.regions || '').split(',').map((r) => r.trim()).filter(Boolean),
        works: p.works || '',
        project: p.project,
        path: paths.length === 1 ? paths[0] : paths,
      }
    })
}
