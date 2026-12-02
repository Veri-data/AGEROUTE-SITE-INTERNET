import { useState } from 'react'
import { Link } from 'react-router-dom'
import HeroSlider from '../components/HeroSlider'
import FlashTicker from '../components/FlashTicker'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Parallax from '../components/Parallax'
import CountUp from '../components/CountUp'
import Button from '../components/Button'
import Icon from '../components/Icon'
import AnimatedTitle from '../components/AnimatedTitle'
import TaglineReveal from '../components/TaglineReveal'
import ProjectCard from '../components/ProjectCard'
import NewsCard from '../components/NewsCard'
import TenderList from '../components/TenderList'
import Rail from '../components/Rail'
import PartnerMarquee from '../components/PartnerMarquee'
import Float from '../components/Float'
import usePageMeta from '../lib/usePageMeta'
import { img, gallery } from '../data/img'
import logo from '../assets/img/logo.png'
import {
  about,
  missions,
  qhse,
  keyFigures,
  projects,
  director,
  tenders,
  news,
  videos,
  documents,
  awareness,
  externalLinks,
  formatDate,
} from '../data/site'

const featured = [
  'pont-henri-konan-bedie',
  'echangeur-carrefour-akwaba',
  'echangeur-amitie-ivoiro-japonaise',
  'pont-de-jacqueville',
  'echangeur-de-la-palmeraie',
  'voie-express-abidjan-grand-bassam',
  'pont-riviere-kan',
  'pont-de-beoumi',
]
  .map((slug) => projects.find((p) => p.slug === slug))
  .filter(Boolean)

const latestNews = [...news].sort((a, b) => b.date.localeCompare(a.date)).slice(1, 4)
const homeDocs = documents.filter((d) => d.home)

const tenderTabs = [
  { id: 'ami', label: 'Manifestations d’intérêt' },
  { id: 'travaux', label: 'Travaux' },
  { id: 'resultats', label: 'Résultats' },
]

function TendersBlock() {
  const [tab, setTab] = useState('ami')
  const items = tenders
    .filter((t) => t.cat === tab)
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    .slice(0, 4)
  return (
    <div className="home-tenders__panel">
      <div className="tabs" role="tablist" aria-label="Type d’avis">
        {tenderTabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls="tenders-panel"
            className={`tabs__btn${tab === t.id ? ' is-active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div id="tenders-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} key={tab} className="fade-swap">
        <TenderList items={items} compact />
      </div>
    </div>
  )
}

export default function Home() {
  usePageMeta(null)

  return (
    <>
      <HeroSlider />
      <FlashTicker />

      {/* ---- Mot du Directeur Général, mis en avant sous le hero ---- */}
      <section className="dg-hero" aria-labelledby="dg-title">
        <span className="dg-hero__word" aria-hidden="true">
          Vision
        </span>
        <div className="container dg-hero__grid">
          <div className="dg-hero__visual">
            <Reveal variant="clip" className="dg-hero__photo">
              <img src={director.photo} alt={`${director.name}, ${director.role} de l’AGEROUTE`} loading="lazy" />
            </Reveal>
            <Float className="dg-hero__sign" amount={24}>
              <strong>{director.name}</strong>
              <span>{director.role}</span>
            </Float>
          </div>
          <div className="dg-hero__body">
            <Reveal>
              <span className="eyebrow">Mot du Directeur Général</span>
              <AnimatedTitle id="dg-title" title={['Notre profession', 'de foi.']} />
            </Reveal>
            <Reveal className="dg-hero__quote" delay={0.1}>
              <Icon name="Quotes" size={48} weight="fill" className="dg-hero__mark" />
              <p>{director.quote}</p>
            </Reveal>
            <Reveal as="ul" className="dg-hero__pillars" stagger={0.1} delay={0.15}>
              {director.pillars.map((p) => (
                <li key={p.title}>
                  <Icon name={p.icon} size={28} weight="light" />
                  <span>
                    <strong>{p.title}</strong>
                    {p.text}
                  </span>
                </li>
              ))}
            </Reveal>
            <Reveal className="btn-row" delay={0.2}>
              <Button to="/agence/mot-du-directeur-general">Lire le message complet</Button>
              <Button to="/agence" variant="outline">
                Découvrir l’agence
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---- Chiffres clés ---- */}
      <section className="figures on-dark" aria-labelledby="figures-title">
        <div className="container">
          <h2 id="figures-title" className="sr-only">
            L’AGEROUTE en chiffres
          </h2>
          <Reveal as="dl" className="figures__grid" stagger={0.08}>
            {keyFigures.map((f) => (
              <div key={f.label} className="figure">
                <Icon name={f.icon} size={32} weight="light" />
                <dd>
                  <CountUp value={f.count} />
                  <span>{f.unit}</span>
                </dd>
                <dt>{f.label}</dt>
              </div>
            ))}
          </Reveal>
        </div>
        <span className="road-line" aria-hidden="true" />
      </section>

      {/* ---- Qui sommes-nous ---- */}
      <section className="section about" aria-labelledby="about-title">
        <div className="container about__grid">
          <div className="about__visual">
            <Reveal variant="clip" className="about__photo">
              <img src={gallery(82)[2] || img('real-82.jpg')} alt="Vue aérienne de l’échangeur du boulevard Valéry Giscard d’Estaing, à Abidjan" loading="lazy" />
            </Reveal>
            <Float className="about__badge" amount={40}>
              <strong>
                <CountUp value={2001} duration={1.6} plain />
              </strong>
              <span>Année de création de l’AGEROUTE</span>
            </Float>
            <Float className="about__iso" amount={-30}>
              <img src={about.isoBadges} alt="Certifications SGS ISO 9001, ISO 14001 et ISO 45001" loading="lazy" />
            </Float>
          </div>
          <Reveal className="about__text">
            <span className="eyebrow">{about.eyebrow}</span>
            <AnimatedTitle id="about-title" title={about.title} />
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <ul className="checks">
              {about.checks.map((c) => (
                <li key={c}>
                  <Icon name="CheckCircle" size={22} weight="fill" />
                  {c}
                </li>
              ))}
            </ul>
            <div className="btn-row">
              <Button to="/agence" variant="dark">
                Découvrir l’agence
              </Button>
              <Link to="/agence/representations" className="link-arrow">
                Nos sept directions territoriales <Icon name="ArrowRight" size={16} weight="bold" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- Missions ---- */}
      <section className="section section--paper" aria-labelledby="missions-title">
        <div className="container">
          <SectionHead
            id="missions-title"
            align="center"
            eyebrow="Nos missions"
            title={['Cinq missions au service', 'de la route ivoirienne.']}
            intro="De la surveillance du réseau à la supervision des chantiers, l’AGEROUTE agit au nom et pour le compte de l’État."
          />
          <Reveal as="ul" className="missions" stagger={0.08}>
            {missions.map((m, i) => (
              <li key={m.title} className="mission">
                <Link to={m.to} className="mission__link">
                  <span className="mission__num" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <span className="mission__icon">
                    <Icon name={m.icon} size={32} weight="light" />
                  </span>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                  <span className="mission__more">
                    En savoir plus <Icon name="ArrowRight" size={16} weight="bold" />
                  </span>
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---- Projets ---- */}
      <section className="section projects-home" aria-labelledby="projects-title">
        <div className="container">
          <SectionHead
            id="projects-title"
            layout="row"
            eyebrow="Projets et réalisations"
            title={['Des ouvrages qui changent', 'le quotidien des Ivoiriens.']}
            intro="Ponts, échangeurs, autoroutes et voiries : chaque chantier est piloté par nos équipes, de la passation des marchés à la réception."
            aside={
              <Button to="/projets" variant="outline">
                Découvrir nos projets
              </Button>
            }
          />
          <Rail label="Projets à la une">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </Rail>
        </div>
      </section>

      {/* ---- Bloc orange QHSE + vidéo ---- */}
      <section className="split-orange" aria-labelledby="qhse-title">
        <div className="split-orange__panel">
          <Reveal className="split-orange__inner">
            <span className="eyebrow eyebrow--ink">{qhse.eyebrow}</span>
            <h2 id="qhse-title">
              {qhse.title[0]}
              <br />
              {qhse.title[1]}
            </h2>
            <p>{qhse.text}</p>
            <ul className="split-orange__points">
              {qhse.points.slice(0, 2).map((pt) => (
                <li key={pt.title}>
                  <Icon name={pt.icon} size={36} weight="light" />
                  <h3>{pt.title}</h3>
                  <p>{pt.text}</p>
                </li>
              ))}
            </ul>
            <Button href={externalLinks.qhsePdf} variant="dark" icon="DownloadSimple">
              Lire la politique QHSE
            </Button>
          </Reveal>
        </div>
        <div className="split-orange__media">
          <Parallax image={img('slide-voirie.jpg')} className="split-orange__img" speed={16} />
          <a href={externalLinks.youtube} target="_blank" rel="noopener noreferrer" className="play">
            <span className="play__btn">
              <Icon name="Play" size={28} weight="fill" />
            </span>
            <span className="play__label">
              Regarder nos vidéos
              <span className="sr-only"> (chaîne YouTube, nouvel onglet)</span>
            </span>
          </a>
        </div>
      </section>

      <TaglineReveal
        id="tagline-title"
        eyebrow="Notre conviction"
        lines={['Le réseau routier est au pays', 'ce que les vaisseaux sanguins', 'sont à l’organisme.', '*Le développement passe par la route.*']}
      />

      {/* ---- Appels d'offres ---- */}
      <section className="section section--paper home-tenders" aria-labelledby="tenders-title">
        <div className="container home-tenders__grid">
          <Reveal className="home-tenders__intro">
            <span className="eyebrow">Marchés publics</span>
            <AnimatedTitle id="tenders-title" title={['Appels d’offres', 'et avis.']} />
            <p>
              Entreprises, bureaux d’études et consultants : retrouvez les avis publiés par l’AGEROUTE, dans le respect
              des procédures de passation transparentes.
            </p>
            <Button to="/appels-d-offres" variant="dark">
              Tous les avis
            </Button>
          </Reveal>
          <Reveal delay={0.1}>
            <TendersBlock />
          </Reveal>
        </div>
      </section>

      {/* ---- Actualités ---- */}
      <section className="section" aria-labelledby="news-title">
        <div className="container">
          <SectionHead
            id="news-title"
            layout="row"
            eyebrow="Actualités"
            title={['La route avance,', 'suivez nos chantiers.']}
            aside={
              <Link to="/actualites" className="link-arrow">
                Toutes les actualités <Icon name="ArrowRight" size={16} weight="bold" />
              </Link>
            }
          />
          <Reveal as="div" className="news-grid" stagger={0.1}>
            {latestNews.map((n) => (
              <NewsCard key={n.slug} item={n} />
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---- Médiathèque : vidéos, publications, sensibilisation ---- */}
      <section className="section section--navy on-dark mediatheque" aria-labelledby="media-title">
        <div className="container">
          <SectionHead
            id="media-title"
            layout="row"
            eyebrow="Médiathèque"
            title={['Vidéos, publications', 'et sensibilisation.']}
            intro="Les reportages AGEROUTE Impact, les documents officiels et nos messages pour préserver la route, bien commun."
          />
          <div className="mediatheque__grid">
            <Reveal as="ul" className="mediatheque__videos" stagger={0.08}>
              {videos.slice(0, 4).map((v) => (
                <li key={v.url}>
                  <a href={v.url} target="_blank" rel="noopener noreferrer" className="video-card">
                    <span className="video-card__play">
                      <Icon name="Play" size={22} weight="fill" />
                    </span>
                    <span className="video-card__tag">{v.tag}</span>
                    <span className="video-card__title">{v.title}</span>
                    <span className="sr-only">(nouvel onglet)</span>
                  </a>
                </li>
              ))}
              <li className="yt-card-wrap">
                <a href={externalLinks.youtube} target="_blank" rel="noopener noreferrer" className="yt-card">
                  <img src={img('slide-pont-jacqueville.jpg')} alt="" loading="lazy" />
                  <span className="yt-card__body">
                    <Icon name="YoutubeLogo" size={40} weight="fill" />
                    <span>
                      <strong>La chaîne YouTube de l’AGEROUTE</strong>
                      Reportages, inaugurations et visites de chantiers.
                    </span>
                    <Icon name="ArrowUpRight" size={24} weight="bold" className="yt-card__go" />
                  </span>
                  <span className="sr-only">(nouvel onglet)</span>
                </a>
              </li>
            </Reveal>
            <Reveal className="mediatheque__side" delay={0.1}>
              <h3>Publications</h3>
              <ul className="pub-list">
                {homeDocs.map((d) => (
                  <li key={d.title}>
                    <a href={d.url} target="_blank" rel="noopener noreferrer">
                      <Icon name={d.pdf ? 'FilePdf' : 'FileText'} size={22} />
                      <span>
                        <span className="pub-list__cat">
                          {d.cat}
                          {d.date && ` · ${formatDate(d.date, { month: 'short', year: 'numeric' })}`}
                        </span>
                        {d.title}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <Link to="/documentation" className="link-arrow">
                Toutes les publications <Icon name="ArrowRight" size={16} weight="bold" />
              </Link>
              <Link to="/sensibilisation" className="aware-teaser">
                <Icon name="Megaphone" size={32} weight="light" />
                <span>
                  <strong>Sensibilisation</strong>
                  {awareness.teaser}
                </span>
                <Icon name="ArrowRight" size={20} weight="bold" className="aware-teaser__go" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---- Maîtres d'ouvrage et partenaires ---- */}
      <section className="partners" aria-labelledby="partners-title">
        <div className="container">
          <Reveal className="owners">
            <div className="owner">
              <img src={img('embleme-ministere.png')} alt="Ministère des Infrastructures et de l’Entretien Routier" loading="lazy" />
              <span>Maître d’ouvrage</span>
            </div>
            <span className="owners__arrow" aria-hidden="true">
              <Icon name="ArrowRight" size={20} weight="bold" />
            </span>
            <div className="owner">
              <img src={logo} alt="AGEROUTE" loading="lazy" />
              <span>Maître d’ouvrage délégué</span>
            </div>
          </Reveal>
          <h2 id="partners-title" className="partners__title">
            Ils financent et accompagnent nos projets
          </h2>
        </div>
        <PartnerMarquee />
      </section>
    </>
  )
}
