import { lazy, Suspense, useEffect, useMemo } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import ProjectExplorer from '../components/ProjectExplorer'
import ConsentGate from '../components/ConsentGate'
import AnchorNav from '../components/AnchorNav'
import Icon from '../components/Icon'
import Button from '../components/Button'
import TwoTone from '../components/TwoTone'
import { projects, coverImages, externalLinks } from '../data/site'
import { img, gallery } from '../data/img'
import { t } from '../i18n'

const RoadMap = lazy(() => import('../components/RoadMap'))

const ongoing = projects.filter((p) => !p.done)

// Anciennes URL (?filtre=…) de la rubrique unique « Projets et réalisations »
const LEGACY = { realisations: '/realisations', ponts: '/projets?type=ponts', echangeurs: '/projets?type=echangeurs', routes: '/projets?type=routes' }

const steps = [
  { icon: 'Crosshair', title: 'Plan de vol et points d’appui', text: 'Des points de calage relevés au GPS garantissent la précision géométrique du levé.' },
  { icon: 'Drone', title: 'Acquisition des images', text: 'Prises de vue verticales et obliques par drone, avec un fort recouvrement entre clichés.' },
  { icon: 'Cube', title: 'Traitement', text: 'Aérotriangulation, nuage de points et modèle numérique de terrain du corridor.' },
  { icon: 'ChartLineUp', title: 'Analyse', text: 'Comparaison avec le projet et les levés précédents : avancement, cubatures, écarts.' },
]

const deliverables = ['Nuages de points 3D', 'Modèles numériques de terrain (MNT)', 'Calcul des cubatures de terrassement', 'Profils en long, profils en travers et plans topographiques']

const orthoUses = [
  { icon: 'ChartLineUp', title: 'Suivi de l’avancement', text: 'Deux campagnes successives comparées montrent ce qui a été réalisé entre deux dates.' },
  { icon: 'UsersThree', title: 'État des lieux avant travaux', text: 'Recensement des biens et des personnes affectées, base des plans d’action de réinstallation.' },
  { icon: 'Barricade', title: 'Contrôle des emprises', text: 'Repérage des occupations du domaine public routier le long des corridors.' },
  { icon: 'Archive', title: 'Mémoire des ouvrages', text: 'Une archive visuelle datée, utile à l’entretien et aux futurs projets.' },
]

export default function Projets() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const legacy = LEGACY[params.get('filtre')]

  useEffect(() => {
    if (legacy) navigate(legacy, { replace: true })
  }, [legacy, navigate])

  const stats = useMemo(
    () => [
      { value: ongoing.length, label: t('page.projets.stat.ongoing') },
      { value: ongoing.filter((p) => p.status === 'travaux').length, label: t('page.projets.stat.works') },
      { value: ongoing.filter((p) => p.status !== 'travaux').length, label: t('page.projets.stat.prep') },
      { value: new Set(ongoing.flatMap((p) => p.regions)).size, label: t('page.projets.stat.regions') },
    ],
    [],
  )

  const aerial = gallery(82)[2] || img('real-82.jpg')

  return (
    <>
      <PageHeader
        title={t('page.projets.title')}
        eyebrow={t('page.projets.eyebrow')}
        lead="Chantiers en préparation et en cours : suivez l’avancement des projets pilotés par l’AGEROUTE, documentés par photogrammétrie et orthophotographie."
        image={coverImages.projets}
      />

      <AnchorNav
        items={[
          { id: 'suivi-des-travaux', label: t('page.projets.nav.works'), icon: 'Crane' },
          { id: 'photogrammetrie', label: t('page.projets.nav.photo'), icon: 'Drone' },
          { id: 'orthophotographie', label: t('page.projets.nav.ortho'), icon: 'Images' },
        ]}
      />

      <section className="figures-band" aria-label={t('page.projets.stats')}>
        <div className="container">
          <Reveal as="dl" className="figures-band__grid figures-band__grid--4" stagger={0.06}>
            {stats.map((s) => (
              <div key={s.label}>
                <dd>{s.value}</dd>
                <dt>{s.label}</dt>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---- Suivi des travaux ---- */}
      <section className="section" id="suivi-des-travaux" aria-labelledby="suivi-title">
        <div className="container">
          <SectionHead
            id="suivi-title"
            layout="row"
            eyebrow={t('page.projets.nav.works')}
            title={['Chantiers en cours', 'et en préparation.']}
            intro="Filtrez les projets par région, type d’ouvrage, statut ou année. L’avancement affiché est le dernier taux publié par l’AGEROUTE."
            aside={
              <Button to="/realisations" variant="outline">
                {t('page.projets.toDone')}
              </Button>
            }
          />
          <ProjectExplorer base={ongoing} statuses={['etudes', 'preparation', 'travaux']} idPrefix="pj" />
        </div>
      </section>

      {/* ---- Photogrammétrie ---- */}
      <section className="section section--paper" id="photogrammetrie" aria-labelledby="photo-title">
        <div className="container split split--top">
          <Reveal className="split__text">
            <span className="eyebrow">{t('page.projets.nav.photo')}</span>
            <h2 id="photo-title">
              <TwoTone title={['Mesurer le chantier', 'depuis le ciel.']} />
            </h2>
            <p>
              La photogrammétrie reconstitue le terrain en trois dimensions à partir de photographies aériennes. Elle
              permet de mesurer un chantier sans l’interrompre : volumes de terrassement, profils de la chaussée,
              contrôle des emprises et des ouvrages.
            </p>
            <ol className="method">
              {steps.map((s, i) => (
                <li key={s.title} className="method__step">
                  <span className="method__num">0{i + 1}</span>
                  <Icon name={s.icon} size={28} weight="light" className="method__icon" />
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
          <div>
            <Reveal variant="clip" className="split__media">
              <img src={aerial} alt="Vue aérienne de l’échangeur du boulevard Valéry Giscard d’Estaing, à Abidjan" loading="lazy" />
            </Reveal>
            <Reveal className="aside-card aside-card--navy on-dark" delay={0.1}>
              <h3>Livrables</h3>
              <ul className="checks">
                {deliverables.map((d) => (
                  <li key={d}>
                    <Icon name="CheckCircle" size={20} weight="fill" /> {d}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---- Orthophotographie ---- */}
      <section className="section" id="orthophotographie" aria-labelledby="ortho-title">
        <div className="container">
          <SectionHead
            id="ortho-title"
            layout="row"
            eyebrow={t('page.projets.nav.ortho')}
            title={['Des images géoréférencées', 'pour suivre chaque chantier.']}
            intro="Une orthophotographie est une image aérienne corrigée des déformations du relief et de la prise de vue : elle se superpose exactement à une carte. Chaque campagne conserve l’état d’un chantier à une date donnée."
          />
          <Reveal as="ul" className="pillars pillars--4 pillars--light" stagger={0.08}>
            {orthoUses.map((u) => (
              <li key={u.title} className="pillar">
                <Icon name={u.icon} size={40} weight="light" />
                <h3>{u.title}</h3>
                <p>{u.text}</p>
              </li>
            ))}
          </Reveal>
          <div className="ortho-map">
            <div className="ortho-map__head">
              <h3>{t('page.projets.map.title')}</h3>
              <p>{t('page.projets.map.text')}</p>
            </div>
            <ConsentGate category="maps">
              <Suspense fallback={<div className="netmap__canvas netmap__canvas--loading" />}>
                <RoadMap projects={projects} label={t('page.projets.map.title')} height="520px" />
              </Suspense>
            </ConsentGate>
            <div className="ortho-map__foot">
              <p className="ortho-map__legend">
                <span className="netmap__marker" style={{ '--c': '#ff7b04' }} aria-hidden="true" /> {t('map.legend.ongoing')}
                <span className="netmap__marker" style={{ '--c': '#134980' }} aria-hidden="true" /> {t('map.legend.done')}
              </p>
              <Button href={externalLinks.sig} size="sm" icon="ArrowUpRight">
                {t('footer.sig')}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
