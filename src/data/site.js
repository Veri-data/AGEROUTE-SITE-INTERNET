/* =========================================================================
   AGEROUTE — contenu du site
   Source : ageroute.ci (contenus publics), réécrits pour le web.
   ========================================================================= */
import { img } from './img'

const slideVoirie = img('slide-voirie.jpg')
const slideJacqueville = img('slide-pont-jacqueville.jpg')
const slideHkb = img('slide-pont-hkb.jpg')
const slideBassam = img('slide-autoroute-bassam.jpg')
const slideRoadtrip = img('slide-roadtrip.jpg')
const dgPhoto = img('dg.jpg')
const isoBadges = img('iso-badges.jpg')
const carteReseau = img('carte-reseau.png')
const carteRepresentations = img('carte-representations.png')
const imgSignalisation = img('signalisation.jpg', 'slide-voirie.jpg')
const imgBanque = img('banque-donnees.jpg', 'slide-roadtrip.jpg')
const imgReseau = img('reseau-routier.jpg', 'slide-autoroute-bassam.jpg')
const imgTravaux = img('travaux.jpg', 'slide-voirie.jpg')
const imgTravauxReseau = img('travaux-reseau.jpg', 'slide-voirie.jpg')
const imgSeminaire = img('seminaire.jpg', 'slide-pont-hkb.jpg')
const qhseBanner = img('qhse-banner.jpg')

export { projects, projectCategories } from './projects'
export { news, newsCategories, videos, events } from './news'

/* ---------------------------------------------------------------- Identité */
export const company = {
  name: 'Agence de Gestion des Routes',
  short: 'AGEROUTE',
  motto: 'Le développement par la route, nous y croyons.',
  pitch:
    'Maître d’ouvrage délégué de l’État de Côte d’Ivoire, l’AGEROUTE programme, conduit et contrôle les travaux qui entretiennent et développent près de 82 000 km de routes.',
  address: {
    street: 'Immeuble AGEROUTE, avenue Terrasson de Fougères',
    city: 'Abidjan Plateau, Côte d’Ivoire',
    po: '08 BP 2604 Abidjan 08',
  },
  phones: ['+225 27 20 25 10 00', '+225 27 20 25 10 02'],
  fax: '+225 27 20 25 10 23',
  email: 'ageroute@ageroute.ci',
  legal:
    'Société d’État régie par la loi n° 97‑519 du 4 septembre 1997, décret de création n° 2001‑592, au capital de 300 000 000 F CFA. Immeuble AGEROUTE, avenue Terrasson de Fougères, Abidjan Plateau.',
  mapQuery: 'Avenue Terrasson de Fougères, Plateau, Abidjan',
}

export const telHref = (p) => `tel:${p.replace(/[^\d+]/g, '')}`

export const socials = [
  { label: 'Facebook', icon: 'FacebookLogo', href: 'https://www.facebook.com/AGEROUTE-C%C3%B4te-dIvoire-196501973744157/' },
  { label: 'LinkedIn', icon: 'LinkedinLogo', href: 'https://www.linkedin.com/company/ageroute' },
  { label: 'X (Twitter)', icon: 'XLogo', href: 'https://twitter.com/AgerouteCi' },
  { label: 'YouTube', icon: 'YoutubeLogo', href: 'https://www.youtube.com/channel/UC70YPyU-rgM2qIAr8vmliPg' },
]

export const externalLinks = {
  sig: 'https://ageroute.ci/ageroute-sig',
  youtube: 'https://www.youtube.com/channel/UC70YPyU-rgM2qIAr8vmliPg',
  qhsePdf: 'https://ageroute.ci/media/files/532/politiqueqhse.pdf',
  ministry: 'http://www.infrastructures.gouv.ci/',
  fer: 'http://fer-ci.org/',
  legacy: 'https://ageroute.ci',
}

/* ---------------------------------------------------------------- Navigation */
export const nav = [
  {
    id: 'agence',
    label: 'L’agence',
    children: [
      { label: 'Présentation', to: '/agence', icon: 'Buildings', desc: 'Statut, missions et historique' },
      { label: 'Mot du Directeur Général', to: '/agence/mot-du-directeur-general', icon: 'Quotes', desc: 'Notre profession de foi' },
      { label: 'Représentations', to: '/agence/representations', icon: 'MapTrifold', desc: 'Sept directions territoriales' },
      { label: 'Prestations et conseils', to: '/agence/conseils', icon: 'Handshake', desc: 'Collectivités et institutions africaines' },
    ],
  },
  {
    id: 'reseau',
    label: 'Réseau routier',
    children: [
      { label: 'Le réseau en chiffres', to: '/reseau', icon: 'RoadHorizon', desc: 'Étendue, classes et ouvrages' },
      { label: 'Programmation des travaux', to: '/reseau#programmation', icon: 'CalendarCheck', desc: 'Étude de gestion du réseau' },
      { label: 'Signalisation et feux', to: '/reseau#signalisation', icon: 'TrafficSignal', desc: 'Plus de 457 carrefours équipés' },
      { label: 'Banque de données routières', to: '/reseau#banque-de-donnees', icon: 'Database', desc: 'L’outil de pilotage du réseau' },
      { label: 'Sensibilisation', to: '/sensibilisation', icon: 'Megaphone', desc: 'La route, un bien commun' },
      { label: 'SIG AGEROUTE', href: 'https://ageroute.ci/ageroute-sig', icon: 'GlobeHemisphereWest', desc: 'Cartographie interactive' },
    ],
  },
  {
    id: 'projets',
    label: 'Projets',
    children: [
      { label: 'Tous les projets', to: '/projets', icon: 'Crane', desc: 'Chantiers en cours et livrés' },
      { label: 'Réalisations', to: '/projets?filtre=realisations', icon: 'CheckCircle', desc: 'Ouvrages mis en service' },
      { label: 'Ponts', to: '/projets?filtre=ponts', icon: 'Bridge', desc: 'Franchir lagunes et fleuves' },
      { label: 'Échangeurs', to: '/projets?filtre=echangeurs', icon: 'Path', desc: 'Fluidifier les carrefours' },
      { label: 'Routes urbaines et interurbaines', to: '/projets?filtre=routes', icon: 'RoadHorizon', desc: 'Voiries, autoroutes et routes' },
    ],
  },
  { id: 'ao', label: 'Appels d’offres', to: '/appels-d-offres' },
  {
    id: 'actualites',
    label: 'Actualités',
    children: [
      { label: 'Toutes les actualités', to: '/actualites', icon: 'Newspaper', desc: 'News et communiqués' },
      { label: 'Vie de l’entreprise', to: '/actualites?filtre=vie', icon: 'UsersThree', desc: 'Sécurité, équipes, événements' },
      { label: 'Événements', to: '/actualites#evenements', icon: 'CalendarBlank', desc: 'Salons, certifications, rencontres' },
      { label: 'Vidéos', to: '/actualites#videos', icon: 'VideoCamera', desc: 'AGEROUTE Impact et reportages' },
      { label: 'Documentation', to: '/documentation', icon: 'FileText', desc: 'Rapports, règlements, QHSE' },
    ],
  },
  { id: 'contact', label: 'Contact', to: '/contact' },
]

export const footerNav = [
  {
    title: 'L’agence',
    links: [
      { label: 'Présentation', to: '/agence' },
      { label: 'Mot du Directeur Général', to: '/agence/mot-du-directeur-general' },
      { label: 'Représentations', to: '/agence/representations' },
      { label: 'Prestations et conseils', to: '/agence/conseils' },
    ],
  },
  {
    title: 'Nos activités',
    links: [
      { label: 'Réseau routier', to: '/reseau' },
      { label: 'Projets et réalisations', to: '/projets' },
      { label: 'Appels d’offres', to: '/appels-d-offres' },
      { label: 'Sensibilisation', to: '/sensibilisation' },
    ],
  },
  {
    title: 'Médias',
    links: [
      { label: 'Actualités', to: '/actualites' },
      { label: 'Documentation', to: '/documentation' },
      { label: 'Chaîne YouTube', href: 'https://www.youtube.com/channel/UC70YPyU-rgM2qIAr8vmliPg' },
      { label: 'SIG AGEROUTE', href: 'https://ageroute.ci/ageroute-sig' },
    ],
  },
]

/* ---------------------------------------------------------------- Accueil */
// Fond du hero : vidéo YouTube officielle de l'AGEROUTE (mettre `enabled: false`
// pour revenir au diaporama de photos, plus rapide : une photo toutes les 4 s).
export const heroVideo = {
  enabled: true,
  youtubeId: '8zLet5d0QVo', // « IMMERSION AKWABA », chaîne Ageroute Vidéos
  start: 1,
  end: 74,
}

// Pour une diapositive vidéo hébergée sur le site : déposer le fichier dans public/videos/
// et ajouter `video: '/videos/mon-film.mp4'`. L'image reste utilisée comme affiche.
export const heroSlides = [
  {
    image: slideVoirie,
    eyebrow: 'Routes et voiries',
    title: ['Graver le bitume,', 'accélérer le développement.'],
    text: 'Faciliter la mobilité des biens et des personnes dans les zones rurales, et assurer la continuité du service vers les villes à fort potentiel économique.',
  },
  {
    image: slideJacqueville,
    eyebrow: 'Ponts',
    title: ['Désenclaver les villes', 'et les régions.'],
    text: 'Des ponts qui améliorent les conditions de vie des populations et soutiennent le développement agricole, touristique et industriel.',
  },
  {
    image: slideHkb,
    eyebrow: 'Ouvrages d’art',
    title: ['Créer le confort', 'et la fluidité du trafic.'],
    text: 'Des échangeurs et des ouvrages d’art qui réduisent les files d’attente dans les grandes agglomérations.',
  },
  {
    image: slideBassam,
    eyebrow: 'Autoroutes',
    title: ['Développer', 'le réseau autoroutier.'],
    text: 'Faciliter le commerce et le transport entre les capitales de l’UEMOA, et accroître le potentiel économique du pays.',
  },
  {
    image: slideRoadtrip,
    eyebrow: 'Préservation du réseau',
    title: ['Protéger durablement', 'nos routes des surcharges.'],
    text: 'Appliquer le règlement n° 14/2005/CM/UEMOA sur le contrôle du gabarit, du poids et de la charge à l’essieu.',
  },
]

export const keyFigures = [
  {
    value: '82 000',
    count: 82000,
    unit: 'km',
    label: 'de routes sous gestion',
    text: 'Soit la moitié du réseau routier de l’UEMOA, entretenu et développé par l’AGEROUTE.',
    icon: 'RoadHorizon',
  },
  {
    value: '5 000',
    count: 5000,
    unit: 'Mds F CFA',
    label: 'd’investissements',
    text: 'Engagés dans les routes, ponts et échangeurs du pays.',
    icon: 'ChartLineUp',
  },
  {
    value: '15',
    count: 15,
    unit: 'millions',
    label: 'de bénéficiaires directs',
    text: 'D’Ivoiriens dont le quotidien dépend de la route.',
    icon: 'UsersThree',
  },
  {
    value: '90',
    count: 90,
    unit: '%',
    label: 'des échanges de transport',
    text: 'Passent par le réseau routier ivoirien.',
    icon: 'Truck',
  },
  {
    value: '5',
    count: 5,
    unit: '%',
    label: 'du PIB national',
    text: 'Porté par la contribution du réseau routier.',
    icon: 'ChartLineUp',
  },
]

export const missions = [
  {
    icon: 'Binoculars',
    title: 'Surveillance du réseau',
    text: 'Inspections et relevés de dégradations pour suivre l’état des routes en terre et revêtues.',
    to: '/reseau#etat',
  },
  {
    icon: 'CalendarCheck',
    title: 'Programmation des travaux',
    text: 'Études de gestion du réseau et planification des campagnes d’entretien routier.',
    to: '/reseau',
  },
  {
    icon: 'HardHat',
    title: 'Gestion des projets',
    text: 'Identification, préparation, contractualisation, coordination et supervision des chantiers.',
    to: '/projets',
  },
  {
    icon: 'Handshake',
    title: 'Assistance aux maîtres d’ouvrage',
    text: 'Conseil et maîtrise d’ouvrage déléguée pour l’État, les collectivités et les institutions.',
    to: '/agence/conseils',
  },
  {
    icon: 'Database',
    title: 'Banque de données routières',
    text: 'Collecte et codification des données du réseau pour décider sur des faits mesurés.',
    to: '/reseau#banque-de-donnees',
  },
]

export const about = {
  eyebrow: 'Qui sommes‑nous',
  title: ['Le bras technique de l’État', 'pour le réseau routier.'],
  paragraphs: [
    'Créée en 2001 aux côtés du Fonds d’Entretien Routier, l’AGEROUTE assure la maîtrise d’ouvrage déléguée des routes, ponts et échangeurs de Côte d’Ivoire.',
    'Elle est l’interlocuteur unique des maîtres d’œuvre et des entreprises, avec une exigence : des procédures de passation transparentes, un contrôle efficace et des paiements rapides.',
  ],
  checks: [
    'Maître d’ouvrage délégué exclusif de l’État',
    'Interlocuteur unique des maîtres d’œuvre et des entreprises',
    'Expertise au service des collectivités locales',
  ],
  isoBadges,
}

export const qhse = {
  eyebrow: 'Qualité, sécurité, environnement',
  title: ['Des ouvrages durables,', 'des chantiers sûrs.'],
  text: 'Après la certification ISO 9001 version 2015, l’AGEROUTE a bâti un système de management intégré QHSE conforme aux normes ISO 14001 version 2015 et ISO 45001 version 2018, pour tenir compte de l’impact de nos chantiers sur l’environnement et la santé des équipes.',
  points: [
    { icon: 'Certificate', title: 'Qualité ISO 9001', text: 'Des processus maîtrisés, de la passation des marchés à la réception des ouvrages.' },
    { icon: 'Leaf', title: 'Environnement ISO 14001', text: 'Études d’impact et mesures de sauvegarde sur chaque projet.' },
    { icon: 'ShieldCheck', title: 'Sécurité ISO 45001', text: 'Un quart d’heure sécurité chaque mois pour toutes les équipes.' },
  ],
  banner: qhseBanner,
}

export const services = [
  {
    title: 'Banque de données routières',
    text: 'Un outil de gestion qui décrit, code et suit chaque section du réseau.',
    image: imgBanque,
    to: '/reseau#banque-de-donnees',
  },
  {
    title: 'État du réseau',
    text: 'Des relevés de dégradations effectués sur les routes en terre et revêtues.',
    image: imgReseau,
    to: '/reseau#etat',
  },
  {
    title: 'Signalisation routière',
    text: 'La gestion, la maintenance et l’extension des feux tricolores.',
    image: imgSignalisation,
    to: '/reseau#signalisation',
  },
  {
    title: 'Programmation des travaux',
    text: 'Études de gestion du réseau et programmation de l’entretien routier.',
    image: imgTravaux,
    to: '/reseau',
  },
]

/* ---------------------------------------------------------------- Directeur général */
export const director = {
  name: 'Fabrice Coulibaly',
  role: 'Directeur Général',
  photo: dgPhoto,
  title: 'Notre profession de foi',
  quote:
    'Je continuerai à inscrire notre Agence dans la modernité en bâtissant des ouvrages plus modernes et respectueux de l’environnement, en restant attaché à la longue tradition ivoirienne de bâtisseurs d’ouvrages de qualité et résilients.',
  pillars: [
    { icon: 'Bridge', title: 'Modernité', text: 'Des ouvrages de dernière génération, comme le pont à haubans du Plateau.' },
    { icon: 'Leaf', title: 'Durabilité', text: 'Un management intégré QHSE conforme aux normes ISO.' },
    { icon: 'Handshake', title: 'Transparence', text: 'Une Agence ouverte au regard et aux critiques des citoyens.' },
  ],
  paragraphs: [
    'Le Président de la République s’est donné pour objectif, non seulement de combler les retards accumulés sur plusieurs décennies dans le secteur routier, mais également de bâtir un des réseaux routiers les plus denses et modernes, convaincu que le défi du développement économique et de la lutte contre la pauvreté se relève, entre autres, en bâtissant des ponts et des routes.',
    'S’inscrivant dans la droite ligne de cette vision, le Ministère en charge des Infrastructures et de l’Entretien Routier a fait de l’AGEROUTE le fer de lance de cette ambition : doter le pays d’un réseau routier moderne et dense en Afrique.',
    'Conscient de cette attente et des défis qui s’y attachent, je continuerai à inscrire notre Agence dans la modernité, en bâtissant des ouvrages plus modernes et respectueux de l’environnement, tout en restant farouchement attaché à la longue tradition ivoirienne de bâtisseurs d’ouvrages de qualité et résilients.',
    'Aujourd’hui qu’il se bâtit en Côte d’Ivoire des infrastructures jamais réalisées auparavant, notamment un pont à haubans au Plateau et divers ouvrages de dernière génération, l’AGEROUTE entend être le bras séculier qui fera entrer le réseau routier ivoirien dans la modernité, avec un maillage plus équilibré du territoire dans une « Côte d’Ivoire solidaire » dans le partage de la route.',
    'Après la certification ISO 9001 version 2015, je veux inscrire l’AGEROUTE dans une vision de durabilité, en bâtissant un système de management intégré QHSE conforme aux normes ISO 9001 version 2015, ISO 14001 version 2015 et ISO 45001 version 2018.',
    'Convaincu que c’est ensemble que nous relèverons ces défis, je sais compter sur la motivation de nos équipes à travers toute la Côte d’Ivoire, et sur les critiques constructives des internautes qui nous suivent sur ce site, bâti pour mieux nous connaître en toute transparence.',
    'Soyez les bienvenu(e)s sur le site qui croit au développement par la route.',
  ],
}

/* ---------------------------------------------------------------- L'agence */
export const agency = {
  lead: 'Un instrument mis en place par l’État de Côte d’Ivoire pour gérer de manière efficiente le réseau routier national.',
  status: [
    'L’AGEROUTE est une société d’État au capital de 300 000 000 F CFA, entièrement détenu par l’État de Côte d’Ivoire. Elle est régie par l’Acte uniforme OHADA relatif au droit des sociétés commerciales et du groupement d’intérêt économique du 17 avril 1997, et par la loi n° 97‑519 du 4 septembre 1997 portant organisation des sociétés d’État.',
    'Elle exécute des missions d’assistance à la maîtrise d’ouvrage et de maîtrise d’ouvrage déléguée, dans une stratégie qui allie la transparence et la rapidité des procédures d’attribution des marchés, l’efficacité du contrôle, la rapidité des paiements et la distinction claire des fonctions de maître d’ouvrage, de maître d’œuvre et d’entreprise.',
  ],
  tutelles: [
    { label: 'Tutelle technique', value: 'Ministère en charge des Infrastructures et de l’Entretien Routier', icon: 'HardHat' },
    { label: 'Tutelle financière', value: 'Ministère de l’Économie et des Finances', icon: 'Scales' },
    { label: 'Capital social', value: '300 000 000 F CFA détenus par l’État', icon: 'Buildings' },
  ],
  extra:
    'L’AGEROUTE conduit aussi des projets d’aménagement, de la recherche routière, et des études d’impact environnemental qui débouchent sur des mesures de sauvegarde adaptées à chaque chantier.',
  history: [
    {
      year: '1980',
      title: 'La crise et la dégradation du réseau',
      text: 'La récession de la décennie 1980 à 1990 contraint l’État à réduire fortement les budgets d’entretien d’un réseau de 82 000 km. Le patrimoine routier se dégrade.',
    },
    {
      year: '1998',
      title: 'Le programme CI‑PAST',
      text: 'Le Programme d’Investissement et d’Ajustement du Secteur des Transports est lancé pour redonner fière allure au réseau, sans atteindre tous ses objectifs.',
    },
    {
      year: '2001',
      title: 'Création de l’AGEROUTE et du FER',
      text: 'Le décret n° 2001‑592 crée l’AGEROUTE, chargée d’une gestion optimale du patrimoine routier, aux côtés du Fonds d’Entretien Routier qui garantit les ressources.',
    },
    {
      year: '2006',
      title: 'Naissance d’AGEROUTE Conseils',
      text: 'L’expertise de l’Agence est sollicitée par les collectivités et des institutions africaines. Un organe dédié au conseil voit le jour.',
    },
    {
      year: '2015',
      title: 'Des ouvrages majeurs en service',
      text: 'Ouverture de la voie express Abidjan, Grand‑Bassam et mise en service du pont Philippe Grégoire Yacé à Jacqueville.',
    },
    {
      year: '2026',
      title: 'Un nouveau cap',
      text: 'Bilan du Plan stratégique et opérationnel 2023 à 2025 et élection de M. Ibrahiman Berté à la présidence du Conseil d’Administration.',
    },
  ],
}

export const representations = {
  lead: 'Sept directions territoriales de zone pour rester proches du réseau, agir vite et mieux contrôler les entreprises de travaux.',
  zones: [
    { city: 'Abidjan', zone: 'Zone d’Abidjan' },
    { city: 'Abidjan', zone: 'Zone du Grand Abidjan' },
    { city: 'Bouaké', zone: 'Zone de Bouaké' },
    { city: 'Korhogo', zone: 'Zone de Korhogo' },
    { city: 'San Pedro', zone: 'Zone de San Pedro' },
    { city: 'Man', zone: 'Zone de Man' },
    { city: 'Abengourou', zone: 'Zone d’Abengourou' },
  ],
  text: 'Cette répartition offre une plus grande proximité avec le réseau national, une forte célérité dans l’action et un contrôle plus serré des prestataires. Elle assure aussi un coût de fonctionnement moindre qu’une représentation systématique dans chaque département ou région.',
  map: carteRepresentations,
}

export const conseils = {
  lead: 'Une expertise certifiée, sollicitée par les collectivités ivoiriennes et par des institutions de toute l’Afrique.',
  paragraphs: [
    'À la suite des premières interventions de ses experts auprès des collectivités territoriales et des institutions internationales, le besoin d’un service d’assistance à la maîtrise d’ouvrage déléguée s’est fait sentir. La Direction Générale a créé AGEROUTE Conseils en 2006.',
    'AGEROUTE Conseils apporte une assistance technique en génie civil, avec une maîtrise des outils et des procédures de conduite d’opérations. Le personnel de l’AGEROUTE constitue son vivier d’experts, et ses moyens sont partagés avec la structure mère.',
    'Dans un contexte de réformes du secteur des transports, de privatisation et de décentralisation, c’est un outil de renforcement des capacités au service de l’AGEROUTE et de ses partenaires.',
  ],
  countries: [
    { country: 'Sénégal', work: 'Mise en place du manuel des procédures' },
    { country: 'Mali', work: 'Formation du personnel dirigeant' },
    { country: 'Tchad', work: 'Rédaction des textes fondateurs' },
    { country: 'Gabon', work: 'Intervention d’un expert en ouvrages d’art' },
    { country: 'Madagascar', work: 'Rédaction du manuel des procédures' },
    { country: 'Kenya et Togo', work: 'Sollicitations d’institutions nationales' },
  ],
  local: {
    title: ['L’AGEROUTE et', 'les collectivités locales.'],
    intro:
      'Un outil efficace, adapté à la nouvelle vision stratégique de développement et d’entretien routier, au service des Conseils généraux et des collectivités de départements.',
    domains: [
      {
        icon: 'Strategy',
        title: 'Identification des projets',
        items: ['Projets annuels et pluriannuels de développement', 'Ouvrages d’art : ponts, dalots, buses', 'Désenclavement des villages', 'Ouverture de pistes rurales et agricoles'],
      },
      {
        icon: 'CalendarCheck',
        title: 'Entretien routier',
        items: ['Programmation de l’entretien routier', 'Inventaire des routes et ouvrages du département', 'Diagnostic de l’état de dégradation', 'Priorités et budgets programmes'],
      },
      {
        icon: 'Gavel',
        title: 'Passation des marchés',
        items: ['Termes de référence (TDR)', 'Dossiers d’appels d’offres (DAO)', 'Plans de passation des marchés', 'Choix des entreprises et maîtres d’œuvre'],
      },
      {
        icon: 'HardHat',
        title: 'Supervision et données',
        items: ['Supervision des travaux routiers', 'Inspections périodiques du réseau', 'Mise à disposition de la Banque de Données Routières'],
      },
    ],
  },
}

/* ---------------------------------------------------------------- Réseau */
export const network = {
  lead: 'Près de 82 000 km de routes, soit la moitié du réseau de l’UEMOA, avec une densité de 25 km pour 100 km².',
  map: carteReseau,
  image: imgTravauxReseau,
  figures: [
    { value: '81 996', unit: 'km', label: 'de réseau routier ivoirien' },
    { value: '7 500', unit: 'km', label: 'de routes bitumées' },
    { value: '74 500', unit: 'km', label: 'de routes en terre' },
    { value: '230', unit: 'km', label: 'd’autoroutes en service' },
    { value: '20 320', unit: '', label: 'ouvrages sur le réseau' },
    { value: '96', unit: '%', label: 'des chefs‑lieux de préfecture reliés au bitume' },
  ],
  paved: [
    { label: 'Routes internationales et régionales (classe A)', value: '4 513 km' },
    { label: 'Routes départementales (classe B)', value: '1 745 km' },
    { label: 'Routes de sous‑préfectures et villages (classe C)', value: '120 km' },
  ],
  earth: [
    { label: 'Voies de classe A', value: '2 493 km' },
    { label: 'Voies de classe B', value: '6 526 km' },
    { label: 'Voies de classe C', value: '35 347 km' },
    { label: 'Pistes rurales et agricoles (classe D)', value: '31 117 km' },
  ],
  structures: [
    { label: 'Passages busés', value: '16 800' },
    { label: 'Ouvrages d’art', value: '570' },
    { label: 'Dalots', value: '1 900' },
    { label: 'Ouvrages provisoires', value: '1 010' },
    { label: 'Bacs (12 à traille, 5 automoteurs)', value: '17' },
  ],
  classification:
    'Une nouvelle classification est en préparation : A pour les autoroutes, N pour les nationales, CU pour la communauté UEMOA, D pour les départementales et districts, U pour les routes urbaines et P pour les routes à usage privé.',
  state: {
    source: 'Diagnostic de référence établi lors des inspections systématiques du réseau (relevés IS 1999).',
    earth: {
      title: 'Le réseau en terre',
      text: 'Les relevés de dégradations sur les routes en terre ont mis en évidence un niveau de service très faible, avec une vitesse moyenne limitée à 35 km/h.',
      points: [
        '15 000 km impraticables, avec 523 coupures sur 220 tronçons',
        '20 000 km fortement dégradés : bourbiers, côtes glissantes, ponts critiques',
        'Une couche de roulement et une largeur de chaussée réduites',
      ],
    },
    paved: {
      title: 'Le réseau revêtu',
      text: 'Les couches de roulement sont conçues pour 15 ans. Or près de 75 % du réseau revêtu (4 875 km) a entre 15 et 35 ans et doit être renforcé, pour environ 731 milliards de F CFA à 150 millions le kilomètre.',
      points: [
        '2 737 km au delà du seuil de dégradation tolérable',
        '1 271 km d’axes prioritaires, soit 191 milliards de F CFA',
        'Environ 50 milliards de F CFA par an nécessaires à l’entretien',
      ],
    },
    priorities: [
      { axis: 'Yamoussoukro, Bouaké', km: '96', cost: '14,4' },
      { axis: 'Bouaké, Katiola, Ferké, Ouangolodougou', km: '276', cost: '41,4' },
      { axis: 'La Côtière', km: '480', cost: '72' },
      { axis: 'Agnibilékro, Bondoukou', km: '140', cost: '21' },
      { axis: 'Toumodi, Oumé', km: '65', cost: '9,75' },
      { axis: 'Toumodi, Dimbokro', km: '42', cost: '6,3' },
      { axis: 'Autres axes et bretelles', km: '172', cost: '25,8' },
    ],
  },
  programming: {
    image: img('programmation-travaux.jpg', 'travaux.jpg'),
    text: 'L’étude de gestion du réseau permet d’arrêter, chaque année, les quantités de travaux d’entretien à programmer et les priorités d’intervention.',
    tasks: [
      { label: 'Réhabilitation des routes en terre', value: '2 946,5', unit: 'km' },
      { label: 'Traitement de points critiques sur les axes principaux', value: '2 500', unit: 'km' },
      { label: 'Reprofilage léger sur les axes traités', value: '4 919', unit: 'km' },
      { label: 'Débroussaillage des accotements des routes revêtues', value: '5 804', unit: 'km' },
      { label: 'Curage des buses et dalots des routes revêtues', value: '5 804', unit: 'u' },
      { label: 'Désenclavement des villages', value: '804', unit: 'km' },
      { label: 'Pose de buses sur les axes traités', value: '213', unit: 'passages' },
      { label: 'Construction d’ouvrages', value: '27', unit: 'u' },
      { label: 'Remplacement de platelages sur ouvrages semi définitifs', value: '81', unit: 'u' },
      { label: 'Remblais d’accès sur ouvrages', value: '111 235', unit: 'm³' },
      { label: 'Réhabilitation et entretien des feux tricolores', value: '255', unit: 'u' },
      { label: 'Inspections du réseau routier (IS et SI)', value: '82 000', unit: 'km' },
    ],
    extra: 'S’y ajoutent les comptages de trafic routier et les travaux d’urgence.',
  },
  signalisation: {
    image: imgSignalisation,
    text: 'L’AGEROUTE veille à l’entretien, à la maintenance et à l’extension du réseau des feux tricolores, par le biais d’entreprises sélectionnées après appel d’offres. Elle élabore des contrats pluriannuels de maintenance, renouvelle le matériel obsolète et ouvre le secteur à toutes les PME compétentes.',
    text2:
      'Les installations sont raccordées à un poste central muni d’un tableau synoptique, et de plus en plus de carrefours sont équipés de feux dits intelligents.',
    timeline: [
      { year: '1962', value: '1ers', label: 'feux installés' },
      { year: '1988', value: '156', label: 'carrefours' },
      { year: '1996', value: '220', label: 'carrefours' },
      { year: '1999', value: '247', label: 'carrefours' },
      { year: 'Aujourd’hui', value: '457+', label: 'carrefours équipés' },
    ],
  },
  bdr: {
    image: imgBanque,
    text: 'La Banque de Données Routières (BDR) est l’outil de gestion qui permet à l’AGEROUTE de connaître précisément son réseau, d’en suivre l’évolution et de programmer les travaux.',
    blocks: [
      {
        icon: 'Signpost',
        title: 'Définition du réseau',
        items: ['Sectionnement du réseau', 'Codification du réseau', 'Système de repérage'],
      },
      {
        icon: 'Ruler',
        title: 'Collecte des données',
        items: ['Données générales', 'Données de trafic', 'Données surfaciques', 'Données structurelles'],
      },
      {
        icon: 'Database',
        title: 'Catalogue des données',
        items: ['Dictionnaire des données', 'Définition des tables', 'Codification des listes de choix'],
      },
      {
        icon: 'Compass',
        title: 'Référencement',
        items: ['Organisation des tables de référence', 'Liens avec le SIG AGEROUTE'],
      },
    ],
  },
}

/* ---------------------------------------------------------------- Sensibilisation */
export const awareness = {
  teaser: 'La route est notre bien commun : dix gestes pour la préserver.',
  image: imgSeminaire,
  lead: 'Le réseau routier est au pays ce que les vaisseaux sanguins sont à l’organisme. Son mauvais état freine le développement.',
  intro:
    'Quelles que soient notre situation sociale ou notre position politique, les routes sont notre bien commun, le chemin de notre prospérité et un héritage pour les générations futures. Ne les détruisons pas par nos comportements.',
  items: [
    { icon: 'Barricade', title: 'Pose de réseaux sur la chaussée', text: 'La destruction non autorisée de la chaussée est un délit passible de poursuites judiciaires.' },
    { icon: 'TrafficSignal', title: 'Destruction des feux tricolores', text: 'Détruire un feu, c’est créer des embouteillages et de lourdes pertes économiques.' },
    { icon: 'TrafficSign', title: 'Détournement des panneaux', text: 'Les panneaux de signalisation garantissent notre sécurité. Préservons‑les.' },
    { icon: 'Leaf', title: 'Ouvrages d’assainissement', text: 'Les préserver, c’est protéger notre environnement immédiat et notre santé.' },
    { icon: 'Warning', title: 'Dos d’âne anarchiques', text: 'Respecter les normes de construction, c’est préserver les véhicules et notre argent.' },
    { icon: 'Clock', title: 'Respect des feux', text: 'Au volant, respecter les feux favorise la fluidité et fait gagner du temps à tous.' },
    { icon: 'Megaphone', title: 'Panneaux publicitaires', text: 'La publicité, c’est bien. La sécurité routière, c’est encore mieux.' },
    { icon: 'MapPin', title: 'Domaine public routier', text: 'Respecter la réglementation d’occupation, c’est réduire l’insécurité routière.' },
    { icon: 'UsersThree', title: 'Occupation des trottoirs', text: 'Des trottoirs libres, ce sont des piétons et des automobilistes en sécurité.' },
    { icon: 'Truck', title: 'Destination des taxes', text: 'Acheter du carburant, c’est aussi contribuer au développement de son pays.' },
  ],
  outro:
    'La construction et l’entretien d’une route coûtent cher à l’État, donc aux contribuables que nous sommes. Ensemble, entretenons les routes : elles sont les veines et les artères du pays.',
}

/* ---------------------------------------------------------------- Appels d'offres */
export const tenderCategories = [
  { id: 'all', label: 'Tous' },
  { id: 'travaux', label: 'Travaux' },
  { id: 'ami', label: 'Manifestations d’intérêt' },
  { id: 'passation', label: 'Passation de marchés' },
  { id: 'fournitures', label: 'Fournitures' },
  { id: 'resultats', label: 'Résultats' },
]

const AO = 'https://ageroute.ci/appels-d-offres/'
export const tenders = [
  {
    id: 'aoi-t-1167-2025',
    cat: 'travaux',
    ref: 'AOI T 1167/2025',
    date: '2025-08-13',
    title: 'Appel d’offres international pour l’autoroute du Nord',
    text: 'Construction de l’autoroute du Nord, sections Darakokaha à Kobo (15 km) et Kobo à Timorokaha (16,5 km).',
    url: `${AO}avis-d-appel-d-offres-de-travaux/668-appel-d-offres-international-aoi-t-1167-2025`,
  },
  {
    id: 'report-2-t19-2024',
    cat: 'travaux',
    ref: 'T 19/2024',
    date: '2024-06-13',
    title: 'Avis de report n° 2 : aménagement des 89 carrefours',
    text: 'Travaux de construction et d’aménagement d’infrastructures d’optimisation et de développement du réseau de voies primaires.',
    url: `${AO}avis-d-appel-d-offres-de-travaux/543-avis-de-report-n-2-appel-d-offres-n-t-19-2024-relatif-a-l-amenagement-des-89-carrefours`,
  },
  {
    id: 'report-t19-2024',
    cat: 'travaux',
    ref: 'T 19/2024',
    date: '2024-05-09',
    title: 'Avis de report de l’appel d’offres sur les 89 carrefours',
    text: 'Report de la date limite de dépôt des offres pour l’aménagement des 89 carrefours.',
    url: `${AO}avis-d-appel-d-offres-de-travaux/537-avis-de-report-de-l-appel-d-offre-n-t19-2024-89-carrefours`,
  },
  {
    id: 'ao-89-carrefours',
    cat: 'travaux',
    ref: 'T 19/2024',
    date: '2024-03-22',
    title: 'Optimisation du réseau de voies primaires et contrôle du trafic',
    text: 'Construction et aménagement d’infrastructures, et réhabilitation du système de contrôle du trafic de 89 carrefours.',
    url: `${AO}avis-d-appel-d-offres-de-travaux/527-construction-et-amenagement-d-infrastructures-d-optimisation-et-de-developpement-du-reseau-de-voies-primaires-rehabilitation-du-systeme-de-controle-du-trafic-89-carrefours`,
  },
  {
    id: 'ami-s75-2026',
    cat: 'ami',
    ref: 'S75/2026',
    date: '2026-05-13',
    title: 'Audit comptable et financier du PDZTA‑2',
    text: 'Services de consultants (firmes) pour l’audit du Programme de Désenclavement des Zones Transfrontalières et Agricoles, phase 2, exercices 2026 à 2028.',
    url: `${AO}avis-de-manifestation-d-interet/704-avis-a-manifestation-d-interet-n-s75-2026-services-de-consultants-firmes`,
  },
  {
    id: 'ami-pk36-mankono',
    cat: 'ami',
    ref: 'PDZTA‑2',
    date: '2026-04-02',
    title: 'Contrôle des travaux de la route PK36, Mankono',
    text: 'Mission de contrôle et de surveillance des travaux d’aménagement de la route PK36 à Mankono (39 km) et de 8 km de voirie.',
    url: `${AO}avis-de-manifestation-d-interet/698-ami-mission-de-controle-et-surveillance-des-travaux-d-amenagement-de-la-route-pk36-mankono-39-km-et-8-km-de-voirie`,
  },
  {
    id: 'ami-zuenoula-toubalo',
    cat: 'ami',
    ref: 'PDZTA‑2',
    date: '2026-04-02',
    title: 'Contrôle des travaux de la route Zuénoula, Toubalo, PK36',
    text: 'Mission de contrôle et de surveillance des travaux d’aménagement de la route (36 km) et de 5 km de voirie.',
    url: `${AO}avis-de-manifestation-d-interet/697-ami-mission-de-controle-et-surveillance-des-travaux-d-amenagement-de-la-route-zuenoula-toubalo-pk36-36-km-et-5-km-de-voirie`,
  },
  {
    id: 'ami-danane-gbeunta',
    cat: 'ami',
    ref: 'PDZTA‑2',
    date: '2026-04-02',
    title: 'Contrôle des travaux de la route Danané, Gbeunta',
    text: 'Mission de contrôle et de surveillance des travaux d’aménagement de la route (27,5 km) et de 5 km de voirie.',
    url: `${AO}avis-de-manifestation-d-interet/696-ami-mission-de-controle-et-surveillance-des-travaux-d-amenagement-de-la-route-danane-gbeunta-27-5-km-et-5-km-de-voirie`,
  },
  {
    id: 'ami-s231-2025',
    cat: 'ami',
    ref: 'S231/2025',
    date: '2025-11-17',
    title: 'Études et contrôle de voiries bitumées',
    text: 'Recrutement d’un consultant pour les études techniques sommaires (APS) et détaillées (APD), puis le suivi et le contrôle des travaux.',
    url: `${AO}avis-de-manifestation-d-interet/682-avis-a-manifestation-d-interet-n-s231-2025`,
  },
  {
    id: 'ami-ptua-audit',
    cat: 'ami',
    ref: 'PTUA',
    date: '2025-05-12',
    title: 'Projet de Transport Urbain d’Abidjan : audits financiers',
    text: 'Recrutement d’un consultant pour les audits financiers et comptables des exercices 2024 et 2025, y compris la clôture du projet.',
    url: `${AO}avis-de-manifestation-d-interet/633-projet-de-transport-urbain-d-abidjan-ptua-avis-a-manifestation-d-interet-services-de-consultants-3`,
  },
  {
    id: 'attribution-thomasset',
    cat: 'passation',
    ref: 'Attribution',
    date: null,
    title: 'Études de la section Thomasset, Adzopé de l’autoroute de l’Est',
    text: 'Avis d’attribution : études techniques, économiques et d’impact environnemental et social de la section Thomasset, Adzopé (70 km).',
    url: `${AO}avis-de-passation-de-marches/679-avis-d-attribution-d-un-marche-selection-d-un-consultant-en-vue-de-la-realisation-des-etudes-techniques-economiques-d-impact-environnemental-et-social-du-projet-de-construction-de-la-section-thomasset-adzope-70-km-de-l-autoroute-thomasset-abengourou`,
  },
  {
    id: 'agpm-pdzta2',
    cat: 'passation',
    ref: 'AGPM',
    date: null,
    title: 'Avis général de passation des marchés du PDZTA‑2',
    text: 'Programme de Désenclavement des Zones Transfrontalières et Agricoles, phase 2.',
    url: `${AO}avis-de-passation-de-marches/671-avis-general-de-passation-de-marches-programme-de-desenclavement-des-zones-transfrontalieres-et-agricoles-phase-2-pdzta-2`,
  },
  {
    id: 'agpm-petit-nassian',
    cat: 'passation',
    ref: 'AGPM',
    date: null,
    title: 'Route Petit Nassian, Kafolo, Téhini',
    text: 'Avis général de passation des marchés du projet d’aménagement et de bitumage de la route.',
    url: `${AO}avis-de-passation-de-marches/670-avis-general-de-passation-des-marches-projet-d-amenagement-et-de-bitumage-de-la-route-petit-nassian-kafolo-tehini`,
  },
  {
    id: 'agpm-autoroute-nord',
    cat: 'passation',
    ref: 'AGPM',
    date: null,
    title: 'Autoroute du Nord, sections Darakokaha, Kobo, Timorokaha',
    text: 'Avis général de passation des marchés du projet de construction de l’autoroute du Nord (31,5 km).',
    url: `${AO}avis-de-passation-de-marches/669-avis-general-de-passation-des-marches-projet-de-construction-de-l-autoroute-du-nord-section-darakokaha-kobo-15-km-kobo-timorokaha-16-5-km`,
  },
  {
    id: 'fournitures-bureau',
    cat: 'fournitures',
    ref: 'Fournitures',
    date: null,
    title: 'Fournitures de bureau et consommables informatiques',
    text: 'Acquisition de fournitures pour le fonctionnement des services de l’AGEROUTE.',
    url: `${AO}appel-offre-de-fournitures/632-acquisition-de-foumitures-de-bureaux-et-consommables-informatiques-pour-le-fonctionnement-de-l-ageroute-agence-de-gestion-des-routes-ageroute`,
  },
  {
    id: 'fournitures-systeme-intelligent',
    cat: 'fournitures',
    ref: 'Fournitures',
    date: null,
    title: 'Système intelligent de gestion du trafic et formation de 50 jeunes',
    text: 'Fourniture d’équipements pour un système intelligent de gestion du trafic et formation aux métiers de la maintenance des feux.',
    url: `${AO}appel-offre-de-fournitures/530-avis-d-appel-d-offres-de-fourniture-d-equipements-systeme-intelligent-et-formation-de-50-jeunes`,
  },
  {
    id: 'fournitures-radars',
    cat: 'fournitures',
    ref: 'Fournitures',
    date: null,
    title: 'Dix radars fixes et deux unités de contrôle',
    text: 'Fourniture et installation de 10 radars fixes et d’équipements pour deux unités de contrôle et de surveillance.',
    url: `${AO}appel-offre-de-fournitures/335-fourniture-et-installation-de-dix-10-radars-fixes-et-d-equipement-pour-deux-02-unites-de-controle-et-de-surveillance`,
  },
  {
    id: 'res-attribution-bad',
    cat: 'resultats',
    ref: 'BAD',
    date: '2025-11-10',
    title: 'Attribution de contrats de consultants, projets financés par la BAD',
    text: 'Sensibilisation des populations au VIH/sida, au paludisme et à la sécurité routière, et renforcement des capacités des femmes.',
    url: `${AO}resultas/681-publication-de-l-attribution-de-contrat-de-consultants-dans-le-cadre-des-projets-finances-par-la-banque-africaine-de-developpement`,
  },
  {
    id: 'res-f116-2025',
    cat: 'resultats',
    ref: 'F 116/2025',
    date: '2025-09-08',
    title: 'Résultats : véhicules pour la route Yakassé Attobrou, Bettié',
    text: 'Appel d’offres ouvert national pour l’acquisition de véhicules 4x4 dans le cadre du projet d’aménagement et de bitumage de la route.',
    url: `${AO}resultas/675-projet-d-amenagement-et-de-bitumage-de-la-route-yakasse-attobrou-bettie-en-republique-de-cote-d-ivoire-appel-d-offres-ouvert-national-n-f-116-2025-relatif-a-l-acquisitions-de-trois-03-vehicules-de-type-4x4-station-wagon-et-d-un-01-vehicule-de-type`,
  },
  {
    id: 'res-s19-2025',
    cat: 'resultats',
    ref: 'S 19/2025',
    date: '2025-05-16',
    title: 'Résultats : route Kanawolo, Korhogo',
    text: 'Manifestation d’intérêt et liste restreinte pour le projet de renforcement et d’aménagement de la route.',
    url: `${AO}resultas/635-avis-de-publication-des-resultats-de-la-manifestation-d-interet-n-s19-2025`,
  },
  {
    id: 'res-s18-2025',
    cat: 'resultats',
    ref: 'S 18/2025',
    date: '2025-05-16',
    title: 'Résultats : route Yakassé Attobrou, Bettié',
    text: 'Manifestation d’intérêt et liste restreinte pour le projet d’aménagement et de bitumage de la route.',
    url: `${AO}resultas/634-avis-de-publication-des-resultats-de-la-manifestation-d-interet-n-s18-2025`,
  },
  {
    id: 'res-rsp26-2024',
    cat: 'resultats',
    ref: 'RSP 26/2024',
    date: '2024-12-26',
    title: 'Évaluation technique : section Thomasset, Adzopé (70 km)',
    text: 'Résultats de l’évaluation des propositions techniques de la consultation restreinte pour l’autoroute Thomasset, Abengourou.',
    url: `${AO}resultas/585-resultats-de-l-evaluation-des-propositions-techniques-dans-le-cadre-de-la-consultation-restreinte-n-rsp26-2024-projet-de-construction-de-la-section-thomasset-adzope-70-km-de-l-autoroute-thomasset-abengourou`,
  },
]

/* ---------------------------------------------------------------- Documentation */
const DOC = 'https://ageroute.ci/actualites/documentations/'
export const documents = [
  {
    cat: 'Dossiers',
    date: '2024-06-28',
    title: 'Plan National de Développement (PND) 2021 à 2025 : tome 1',
    url: 'https://ageroute.ci/actualites/dossiers/545-pnd-tome1',
    home: true,
  },
  {
    cat: 'Dossiers',
    date: '2024-06-28',
    title: 'Plan National de Développement (PND) 2021 à 2025 : tome 2',
    url: 'https://ageroute.ci/actualites/dossiers/546-pnd-2021-2025-tome2',
  },
  {
    cat: 'Rapports',
    date: '2025-06-17',
    title: 'Programme de Désenclavement des Zones Transfrontalières et Agricoles, phase 2',
    url: `${DOC}19-rapports/658-programme-de-desenclavement-des-zones-transfrontalieres-et-agricoles-phase-2-code-sap-cote-d-ivoire-p-ci-db0-009`,
    home: true,
  },
  {
    cat: 'Rapports',
    date: '2025-03-05',
    title: 'Plan d’action de réinstallation : route Mankono, Zuénoula',
    url: `${DOC}19-rapports/618-p-a-r-route-mankono-zuenoula`,
  },
  {
    cat: 'Rapports',
    date: '2025-03-05',
    title: 'Plan d’action de réinstallation : route Danané, Gbeunta',
    url: `${DOC}19-rapports/617-p-a-r-route-danane-gbeunta`,
  },
  {
    cat: 'Rapports',
    date: '2025-01-15',
    title: 'Études d’impact environnemental et social : routes Zuénoula, Mankono et Danané, Gbeunta',
    url: `${DOC}19-rapports/600-rapports-d-etude-d-impact-environnemental-et-social-routes-zuenoula-mankono-danane-gbeunta`,
  },
  {
    cat: 'QHSE',
    date: '2023-04-03',
    title: 'La politique QHSE de l’AGEROUTE',
    url: 'https://ageroute.ci/media/files/532/politiqueqhse.pdf',
    pdf: true,
    home: true,
  },
  {
    cat: 'Rapports',
    date: '2022-09-06',
    title: 'Rapport de suivi social, juin 2022',
    url: `${DOC}19-rapports/406-rapport-de-suivi-social-des-mois-de-juin-2022`,
  },
  {
    cat: 'Règlements',
    date: null,
    title: 'Règlement n° 14/2005/CM/UEMOA sur le contrôle du gabarit, du poids et de la charge à l’essieu',
    url: `${DOC}34-reglements/93-reglement-n-14-2005-cm-uemoa`,
    home: true,
  },
]

/* ---------------------------------------------------------------- Partenaires */
const logos = import.meta.glob('../assets/img/partner-*.png', { eager: true, import: 'default' })
const logo = (slug) => logos[`../assets/img/partner-${slug}.png`]


export const partners = [
  { name: 'Banque mondiale', slug: 'banque-mondiale', href: 'https://www.banquemondiale.org/' },
  { name: 'Banque africaine de développement', slug: 'banque-africaine-developpement', href: 'https://www.afdb.org/fr/' },
  { name: 'Union européenne', slug: 'union-europeenne', href: 'https://europa.eu/' },
  { name: 'Agence française de développement', slug: 'agence-francaise-developpement', href: 'https://www.afd.fr/' },
  { name: 'Banque islamique de développement', slug: 'isdb', href: 'https://www.isdb.org/' },
  { name: 'BADEA', slug: 'badea', href: 'https://www.badea.org/' },
  { name: 'Fonds koweïtien', slug: 'kuwait-fund', href: 'https://www.kuwait-fund.org/' },
  { name: 'Fonds OPEP (OFID)', slug: 'ofid', href: 'https://opecfund.org/' },
  { name: 'JICA', slug: 'jica', href: 'https://www.jica.go.jp/' },
  { name: 'KOICA', slug: 'koica', href: 'https://www.koica.go.kr/' },
  { name: 'BOAD', slug: 'boad', href: 'https://www.boad.org/' },
  { name: 'UEMOA', slug: 'uemoa', href: 'https://www.uemoa.int/' },
  { name: 'CEDEAO', slug: 'cedeao', href: 'https://www.ecowas.int/' },
  { name: 'BIDC', slug: 'bidc', href: 'https://www.bidc-ebid.com/fr/' },
  { name: 'Exim Bank de Chine', slug: 'exim-bank', href: 'http://english.eximbank.gov.cn/' },
  { name: 'Fonds d’Entretien Routier', slug: 'fer', href: 'http://fer-ci.org/' },
  { name: 'AFRICATIP', slug: 'africatip', href: 'http://www.africatip.net/' },
  { name: 'AGEPAR', slug: 'agepar', href: 'http://www.agepar.net/' },
  { name: 'Korea Expressway Corporation', slug: 'korea-expressway-corporation', href: 'http://www.ex.co.kr/eng/' },
  { name: 'Association mondiale de la route (PIARC)', slug: 'world-road', href: 'https://www.piarc.org/fr/' },
]
  .map((p) => ({ ...p, logo: logo(p.slug) }))
  .filter((p) => p.logo)

/* ---------------------------------------------------------------- Divers */
export const coverImages = {
  agence: slideHkb,
  reseau: imgTravauxReseau,
  projets: slideBassam,
  appels: slideVoirie,
  actualites: slideJacqueville,
  documentation: imgBanque,
  contact: slideRoadtrip,
  sensibilisation: imgSeminaire,
  conseils: slideHkb,
}

export const formatDate = (iso, opts = { day: 'numeric', month: 'long', year: 'numeric' }) =>
  iso ? new Intl.DateTimeFormat('fr-FR', opts).format(new Date(iso)) : ''
