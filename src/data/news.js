import { img } from './img'

const SRC = 'https://ageroute.ci/'

export const newsCategories = [
  { id: 'all', label: 'Toutes' },
  { id: 'news', label: 'News' },
  { id: 'chantiers', label: 'Chantiers' },
  { id: 'gouvernance', label: 'Gouvernance' },
  { id: 'vie', label: 'Vie de l’entreprise' },
]

export const news = [
  {
    slug: 'echangeur-palmeraie-travaux-avancent',
    cat: 'chantiers',
    tag: 'Actu chantier',
    date: '2026-03-06',
    title: 'Échangeur de la Palmeraie : les travaux avancent bien',
    image: img('m-694.jpg'),
    excerpt: 'Réalisation des rampes d’accès et pose des équipements : le chantier entre dans sa phase de finition.',
    body: [
      'Sur le chantier de l’échangeur de la Palmeraie, à Cocody, les travaux se poursuivent : réalisation des rampes d’accès et pose des équipements.',
    ],
    source: `${SRC}actualites/news/694-actuchantier-echangeur-de-la-palmeraie-les-travaux-avancent-bien`,
  },
  {
    slug: 'fraternite-fer-ageroute',
    cat: 'vie',
    tag: 'Vie de l’entreprise',
    date: '2026-03-12',
    title: 'Fraternité et partage : le FER et l’AGEROUTE unis autour d’une même table',
    image: img('art-626.jpg'),
    excerpt: 'Le 11 mars 2026, l’esplanade du siège du FER au Plateau s’est transformée en espace de communion et de fraternité.',
    body: [
      'Le mercredi 11 mars 2026, l’esplanade du siège du Fonds d’Entretien Routier (FER), au Plateau, s’est transformée en un véritable espace de communion et de fraternité entre les équipes du FER et de l’AGEROUTE.',
    ],
    source: `${SRC}actualites/news/695-ageroutenews-fraternite-partage-fer-ageroute-unis-autour-d-une-meme-table`,
  },
  {
    slug: 'corridor-abidjan-lagos-alcoma',
    cat: 'gouvernance',
    tag: 'Coopération régionale',
    date: '2026-02-20',
    title: 'Corridor Abidjan, Lagos : l’expertise ivoirienne inspire la coopération régionale',
    image: img('m-693.jpg', 'slide-autoroute-bassam.jpg'),
    excerpt: 'Le Conseil d’Administration de l’ALCoMA s’est réuni à Abidjan les 19 et 20 février 2026.',
    body: [
      'Les membres du Conseil d’Administration de l’ALCoMA, organe chargé de la construction et de la gestion du corridor Abidjan, Lagos, se sont réunis les jeudi 19 et vendredi 20 février 2026 au Plateau, à Abidjan.',
      'La rencontre s’est tenue en présence des représentants de plusieurs pays de la CEDEAO, aux côtés d’experts techniques et institutionnels.',
    ],
    source: `${SRC}actualites/news/693-ageroutenews-corridor-abidjan-lagos-l-expertise-ivoirienne-inspire-la-cooperation-regionale`,
  },
  {
    slug: 'visite-ministre-boulevard-germain-koffi-gadeau',
    cat: 'chantiers',
    tag: 'Visite de chantier',
    date: '2026-02-12',
    title: 'Le Ministre des Infrastructures visite le prolongement du boulevard Germain Koffi Gadeau',
    image: img('art-684.jpg'),
    excerpt: 'À Bingerville, le Ministre Yacouba Hien‑Sié s’est imprégné de l’état d’avancement des travaux.',
    body: [
      'Bingerville, le 12 février 2026 : le Ministre des Infrastructures et de l’Entretien Routier, M. Yacouba Hien‑Sié, a effectué une visite de terrain sur le chantier du prolongement du boulevard Germain Koffi Gadeau.',
    ],
    source: `${SRC}actualites/news/690-ageroutenews-visite-de-chantier-le-mier-s-impregne-de-l-etat-d-avancement-des-travaux-du-prolongement-du-boulevard-germain-coffi-gadeau`,
  },
  {
    slug: 'echangeur-feh-kesse-bingerville',
    cat: 'chantiers',
    tag: 'Concertation',
    date: '2026-02-11',
    title: 'Échangeur du carrefour Feh Kessé à Bingerville : information et concertation',
    image: img('m-689.jpg', 'real-81.jpg'),
    excerpt: 'Avant le démarrage des travaux, l’AGEROUTE a informé et sensibilisé les populations de Bingerville.',
    body: [
      'Dans le cadre du démarrage des travaux d’aménagement de l’échangeur du carrefour Feh Kessé, une séance d’information et de sensibilisation des populations s’est tenue le mardi 11 février 2026 à Bingerville, à l’initiative de l’AGEROUTE, maître d’ouvrage délégué du projet.',
    ],
    source: `${SRC}actualites/news/689-projet-d-amenagement-de-l-echangeur-du-carrefour-feh-kesse-a-bingerville-information-concertation-et-engagement-partage`,
  },
  {
    slug: 'y4-premiere-visite-ministre',
    cat: 'chantiers',
    tag: 'Autoroute Y4',
    date: '2026-02-06',
    title: 'Autoroute périphérique Y4 : première visite de terrain du Ministre, cap sur l’achèvement',
    image: img('slide-roadtrip.jpg'),
    excerpt: 'Le 5 février 2026, le Ministre a visité les sections 2 et 3 de l’autoroute de contournement d’Abidjan.',
    body: [
      'Le jeudi 5 février 2026, le Ministre des Infrastructures et de l’Entretien Routier, M. Yacouba Hien‑Sié, a effectué sa première visite de terrain sur les sections 2 et 3 de l’autoroute périphérique d’Abidjan, dite Y4, avec un cap clair : l’achèvement des travaux.',
    ],
    source: `${SRC}actualites/news/692-ageroutenews-autoroute-peripherique-d-abidjan-y4-premiere-visite-terrain-du-ministre-cap-sur-l-achevement-des-travaux`,
  },
  {
    slug: 'communique-ageroute-mai-2026',
    cat: 'news',
    tag: 'Communiqué',
    date: '2026-05-20',
    title: 'Communiqué de l’Agence de Gestion des Routes',
    image: img('art-707.jpg'),
    excerpt: 'L’AGEROUTE porte à la connaissance du public une information officielle. Consultez le communiqué complet.',
    body: [
      'L’Agence de Gestion des Routes (AGEROUTE) porte à la connaissance du public un communiqué officiel, publié le 20 mai 2026.',
      'Le document complet est consultable sur le site institutionnel de l’Agence.',
    ],
    source: `${SRC}actualites/news/707-communique-de-l-agence-de-gestion-des-routes-ageroute`,
  },
  {
    slug: 'atelier-evaluation-interventions-2023-2025',
    cat: 'gouvernance',
    tag: 'Atelier',
    date: '2026-05-16',
    title: 'L’AGEROUTE à l’atelier d’évaluation des interventions sur le réseau routier 2023 à 2025',
    image: img('art-708.jpg'),
    excerpt:
      'Yamoussoukro accueille du 14 au 16 mai 2026 un atelier consacré au bilan 2023 à 2025 et aux perspectives 2026 à 2030.',
    body: [
      'La capitale politique, Yamoussoukro, abrite du 14 au 16 mai 2026 un atelier majeur consacré au bilan des interventions sur le réseau routier pour la période 2023 à 2025, ainsi qu’aux perspectives pour la période 2026 à 2030.',
      'L’AGEROUTE y prend part aux côtés des acteurs du secteur routier.',
    ],
    source: `${SRC}actualites/news/708-ageroutenews-2`,
  },
  {
    slug: 'metro-abidjan-visite-ministre',
    cat: 'chantiers',
    tag: 'Métro d’Abidjan',
    date: '2026-05-12',
    title: 'Métro d’Abidjan : le ministre Hien Sié s’imprègne de l’évolution des travaux de la ligne 1',
    image: img('art-709.jpg'),
    excerpt: 'Le mardi 12 mai 2026, visite des travaux de construction de la ligne 1 du métro d’Abidjan.',
    body: [
      'Le mardi 12 mai 2026, le Ministre Hien Sié s’est rendu sur les chantiers de construction de la ligne 1 du métro d’Abidjan pour s’imprégner de l’évolution des travaux.',
    ],
    source: `${SRC}actualites/news/709-travaux-de-construction-du-metro-d-abidjan-le-ministre-hien-sie-s-impregne-de-l-evolution-des-travaux-de-la-ligne-1-mardi-12-mai-2026`,
  },
  {
    slug: 'premiere-prise-de-contact-pca',
    cat: 'gouvernance',
    tag: 'Gouvernance',
    date: '2026-05-11',
    title: 'Première prise de contact entre M. Ibrahiman Berté, nouveau PCA, et l’équipe dirigeante',
    image: img('art-710.jpg'),
    excerpt:
      'Le lundi 11 mai 2026, un Comité de Direction singulier s’est tenu au siège, en présence du nouveau Président du Conseil d’Administration.',
    body: [
      'Le lundi 11 mai 2026 s’est tenu au siège de l’Agence un Comité de Direction pour le moins singulier.',
      'M. Ibrahiman Berté, Président du Conseil d’Administration depuis le 22 avril 2026, y était invité pour une prise de contact avec les membres du Comité de Direction de l’AGEROUTE.',
      'Le Comité a débuté par un tour de table au cours duquel chaque membre a présenté ses fonctions et ses activités.',
    ],
    source: `${SRC}actualites/news/710-ageroutenews-premiere-prise-de-contact-entre-m-ibrahiman-berte-nouveau-pca-et-l-equipe-dirigeante-de-l-ageroute`,
  },
  {
    slug: 'ibrahiman-berte-elu-pca',
    cat: 'gouvernance',
    tag: 'Gouvernance',
    date: '2026-04-22',
    title: 'Ibrahiman Berté élu Président du Conseil d’Administration de l’AGEROUTE',
    image: img('art-703.jpg'),
    excerpt:
      'Le 22 avril 2026, une session extraordinaire du Conseil d’Administration a marqué un tournant institutionnel pour l’Agence.',
    body: [
      'Ce mercredi 22 avril 2026, le siège de l’AGEROUTE a abrité une session extraordinaire du Conseil d’Administration, marquant un tournant institutionnel majeur pour l’Agence. À l’ordre du jour : l’élection du nouveau Président du Conseil d’Administration, à la suite de la nomination de M. Ibrahiman Berté comme Administrateur représentant la Présidence de la République, et la passation de charges avec le Président sortant.',
      'Présidée par le doyen des administrateurs, M. Koné Mahamadou, représentant la Primature, la session s’est tenue en présence du Directeur Général du Portefeuille de l’État, M. Seydou Bamba, et du Directeur Général de l’Agence, M. Fabrice Coulibaly. M. Ibrahiman Berté a été élu à l’unanimité.',
      'La passation de charges avec le PCA sortant, M. Séverin Baillet, a été présidée par M. Claude Zongo, représentant du Ministère des Infrastructures et de l’Entretien Routier. Le nouveau PCA a rendu hommage au travail de son prédécesseur et affirmé prendre ses fonctions avec humilité et détermination.',
    ],
    source: `${SRC}actualites/news/703-ageroutenews-un-nouveau-cap-a-l-ageroute-ibrahiman-berte-elu-president-du-conseil-d-administration`,
  },
  {
    slug: 'recrutement-specialistes-sauvegarde',
    cat: 'news',
    tag: 'Recrutement',
    date: '2026-03-13',
    title: 'Avis de recrutement : spécialistes en sauvegarde environnementale et sociale',
    image: img('art-691.jpg', 'seminaire.jpg'),
    excerpt: 'L’AGEROUTE recrute un spécialiste en sauvegarde environnementale et un spécialiste en sauvegarde sociale.',
    body: [
      'L’AGEROUTE lance le recrutement d’un spécialiste en sauvegarde environnementale et d’un spécialiste en sauvegarde sociale.',
      'Les termes de référence et les modalités de candidature sont disponibles sur le site institutionnel.',
    ],
    source: `${SRC}actualites/news/691-avis-de-recrutement-d-un-specialiste-en-sauvegarde-environnementale-et-d-un-specialiste-en-sauvegarde-sociale`,
  },
  {
    slug: 'visite-chantier-prolongement-boulevard',
    cat: 'chantiers',
    tag: 'Visite de chantier',
    date: '2025-11-26',
    title: 'Visite de chantier du prolongement du boulevard Germain Koffi Gadeau',
    image: img('art-684.jpg'),
    excerpt:
      'Le Ministre de l’Équipement et de l’Entretien Routier a visité le chantier, lancé en février 2024 et dont l’achèvement est prévu en 2026.',
    body: [
      'Abidjan, le mercredi 26 novembre 2025 : le Ministre de l’Équipement et de l’Entretien Routier, Dr Amédé Koffi Kouakou, accompagné du Directeur Général de l’AGEROUTE, M. Fabrice Coulibaly, et de la Directrice Générale du FER, Mme Annick Tohe Lasmel, a visité le chantier de prolongement du boulevard Germain Koffi Gadeau, ex boulevard Mitterrand.',
      'Lancé le 6 février 2024 et dont l’achèvement est prévu courant 2026, ce projet ambitionne de transformer la mobilité vers Bingerville.',
    ],
    source: `${SRC}projets/projets-routiers/urbains/684-ageroutenews-2`,
  },
  {
    slug: 'visite-rond-point-mairie-abobo',
    cat: 'chantiers',
    tag: 'Visite de chantier',
    date: '2025-05-16',
    title: 'Visite de chantier de M. Fabrice Coulibaly au rond‑point de la Mairie d’Abobo',
    image: img('art-637.jpg'),
    excerpt: 'Le Directeur Général a effectué une visite technique sur le site du rond‑point de la Mairie d’Abobo.',
    body: [
      'Le vendredi 16 mai 2025, M. Fabrice Coulibaly, Directeur Général de l’AGEROUTE, a effectué une visite technique sur le site du rond‑point de la Mairie d’Abobo.',
      'Cette visite a permis de faire le point sur l’avancement des travaux et sur les prochaines étapes du chantier.',
    ],
    source: `${SRC}actualites/news/637-ageroutenews-visite-de-chantier-de-m-fabrice-coulibaly-rond-point-de-la-mairie-d-abobo`,
  },
  {
    slug: 'lancement-voirie-sakassou',
    cat: 'chantiers',
    tag: 'Lancement de travaux',
    date: '2025-04-19',
    title: 'Lancement des travaux de bitumage de la voirie de Sakassou',
    image: img('art-631.jpg'),
    excerpt: 'Un tournant majeur pour Sakassou avec le lancement officiel des travaux d’aménagement et de bitumage.',
    body: [
      'Sakassou, 19 avril 2025 : c’est un tournant majeur que vient de prendre la ville avec le lancement officiel des travaux d’aménagement et de bitumage de sa voirie urbaine.',
      'Porté par l’État de Côte d’Ivoire, ce projet marque une avancée concrète vers une ville plus accessible, plus moderne et mieux connectée.',
    ],
    source: `${SRC}actualites/news/631-ageroutenews-lancement-des-travaux-de-bitumage-de-la-voirie-de-sakassou`,
  },
  {
    slug: 'ageroute-celebre-unite-partage',
    cat: 'vie',
    tag: 'Vie de l’entreprise',
    date: '2025-03-25',
    title: 'L’AGEROUTE célèbre l’unité et le partage',
    image: img('art-626.jpg'),
    excerpt:
      'Une rupture collective du jeûne musulman et du Carême chrétien a rassemblé les acteurs clés du secteur routier.',
    body: [
      'Le mardi 25 mars 2025, l’AGEROUTE a organisé une rupture collective du jeûne musulman et du Carême chrétien catholique, rassemblant les acteurs clés du secteur routier dans un esprit d’unité et de partage.',
    ],
    source: `${SRC}actualites/news/626-ageroutenews-l-ageroute-celebre-l-unite-et-le-partage`,
  },
  {
    slug: 'routes-ahorosso',
    cat: 'chantiers',
    tag: 'Lancement de travaux',
    date: '2025-03-21',
    title: 'Ahorosso : lancement du reprofilage lourd dans le département de Bongouanou',
    image: img('art-625.jpg'),
    excerpt: 'Le Directeur Général a lancé les travaux de reprofilage lourd et de traitement des points critiques.',
    body: [
      'Ahorosso, 21 mars 2025 : en présence de M. Ahoua N’Doli Théophile, Inspecteur Général d’État, le Directeur Général de l’AGEROUTE, M. Fabrice Coulibaly, représentant le Ministre de l’Équipement et de l’Entretien Routier, a procédé au lancement des travaux de reprofilage lourd et de traitement des points critiques dans le département de Bongouanou.',
    ],
    source: `${SRC}actualites/news/625-ageroutenews-ahorosso-des-routes-transformees-pour-booster-la-mobilite-et-l-economie-locale`,
  },
  {
    slug: 'inauguration-echangeur-akwaba',
    cat: 'chantiers',
    tag: 'Inauguration',
    date: '2025-03-19',
    title: 'Inauguration de l’échangeur du carrefour Akwaba',
    image: img('art-623.jpg', 'art-621.jpg'),
    excerpt: 'Le Vice‑président de la République, M. Tiémoko Meyliet Koné, a inauguré l’échangeur du carrefour Akwaba.',
    body: [
      'Abidjan, le 19 mars 2025 : le Vice‑président de la République, M. Tiémoko Meyliet Koné, a procédé à l’inauguration officielle de l’échangeur du carrefour Akwaba.',
    ],
    source: `${SRC}actualites/news/623-ageroutenew`,
  },
  {
    slug: 'quart-heure-securite-mai-2025',
    cat: 'vie',
    tag: 'Sécurité',
    date: '2025-05-02',
    title: 'Quart d’heure sécurité de mai 2025 : les relations interpersonnelles au travail',
    image: img('art-642.jpg'),
    excerpt: 'Les relations interpersonnelles englobent toutes nos interactions, formelles ou informelles, au travail.',
    body: [
      'Les relations interpersonnelles englobent toutes les interactions que nous avons avec les autres, qu’il s’agisse d’échanges formels ou informels. Au travail, elles pèsent sur la sécurité, le bien‑être et la performance collective.',
    ],
    source: `${SRC}actualites/vie-de-l-entreprise/642-quart-d-heure-securite-du-mois-de-mai-2025-les-relations-interpersonnelles-au-travail`,
  },
  {
    slug: 'quart-heure-securite-avril-2025',
    cat: 'vie',
    tag: 'Sécurité',
    date: '2025-04-09',
    title: 'Quart d’heure sécurité d’avril 2025 : la sécurité routière',
    image: img('art-641.jpg'),
    excerpt: 'Le gouvernement a érigé la sécurité routière en priorité, avec l’objectif de réduire de moitié le nombre de victimes.',
    body: [
      'En Côte d’Ivoire, la sécurité routière a été érigée en priorité par le gouvernement, avec l’objectif de diminuer de 50 % le nombre de victimes d’accidents.',
      'Chaque collaborateur de l’AGEROUTE est un ambassadeur de la sécurité, au volant comme sur les chantiers.',
    ],
    source: `${SRC}actualites/vie-de-l-entreprise/641-quart-d-heure-securite-du-mois-d-avril-2025-la-securite-routiere`,
  },
]

export const events = [
  {
    date: '2024-09-13',
    title: 'L’AGEROUTE, partenaire stratégique du Salon des Collectivités Territoriales',
    text: 'Du 5 au 7 septembre 2024, l’AGEROUTE a marqué la 3e édition du Salon, carrefour d’échanges entre décideurs publics.',
  },
  {
    date: '2023-11-07',
    title: 'Partage d’expérience entre l’AGEROUTE Côte d’Ivoire et l’AGEROUTE Guinée',
    text: 'Le 7 novembre 2023 à Abidjan, M. Fabrice Coulibaly a reçu la visite du Directeur Général de l’AGEROUTE Guinée, pour un échange d’expériences.',
  },
  {
    date: '2023-11-07',
    title: 'Relations extérieures : des liens étroits avec le groupe Parera',
    text: 'Le conseiller technique du Directeur Général chargé des réseaux divers et le chef du département du système d’information se sont rendus à Toulouse.',
  },
  {
    date: '2022-12-08',
    title: 'C’est officiel : la triple certification ISO 9001, 14001 et 45001',
    text: 'L’AGEROUTE obtient la certification de son système de management intégré qualité, environnement, santé et sécurité.',
  },
  {
    date: '2022-08-02',
    title: 'Rencontres annuelles des mobilités (RAMES 2022)',
    text: 'L’AGEROUTE présente ses réalisations et ses missions au public local et international.',
  },
]

export const videos = [
  {
    title: 'AGEROUTE Impact : route Niéméné, Foumbolo',
    tag: 'AGEROUTE Impact',
    url: `${SRC}actualites/videos/702-ageroute-impact-route-niemene-foumbolo`,
  },
  {
    title: 'Récap : atelier bilan du Plan stratégique et opérationnel 2023 à 2025',
    tag: 'Récap',
    url: `${SRC}actualites/videos/701-recap-atelier-bilan-du-plan-strategique-et-operationnel-2023-2025`,
  },
  {
    title: 'AGEROUTE Impact : l’ancienne route menant au parc du Banco',
    tag: 'AGEROUTE Impact',
    url: `${SRC}actualites/videos/700-ageroute-impact-ancienne-route-menant-au-parc-du-banco`,
  },
  {
    title: 'L’AGEROUTE au FODESE 2026 à Bouaké',
    tag: 'Événement',
    url: `${SRC}actualites/videos/699-l-ageroute-au-fodese-2026-a-bouake`,
  },
  {
    title: 'Cérémonie de remise du prix QHSE 2024',
    tag: 'QHSE',
    url: `${SRC}actualites/videos/616-2025-02-27-09-39-22`,
  },
  {
    title: 'Bon à savoir : renforcement de la route Korhogo, Sinématiali, Ferké',
    tag: 'Bon à savoir',
    url: `${SRC}actualites/videos/583-bon-a-savoir-projet-de-renforcement-de-la-route-korhogo-sinematiali-ferke`,
  },
]
