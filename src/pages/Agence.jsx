import { useRef } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Icon from '../components/Icon'
import Button from '../components/Button'
import TwoTone from '../components/TwoTone'
import { gsap, useMotion } from '../lib/gsap'
import { agency, missions, qhse, about, coverImages, director, externalLinks } from '../data/site'
import { t } from '../i18n'

function Timeline({ items }) {
  const ref = useRef(null)
  useMotion(() => {
    gsap.fromTo(
      ref.current.querySelector('.timeline__fill'),
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top 70%', end: 'bottom 60%', scrub: true },
      },
    )
  })
  return (
    <div className="timeline" ref={ref}>
      <span className="timeline__rail" aria-hidden="true">
        <span className="timeline__fill" />
      </span>
      <Reveal as="ol" stagger={0.12}>
        {items.map((h) => (
          <li key={h.year} className="timeline__item">
            <span className="timeline__year">{h.year}</span>
            <div className="timeline__card">
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </div>
          </li>
        ))}
      </Reveal>
    </div>
  )
}

const subPages = [
  { to: '/agence/organisation', icon: 'TreeStructure', title: 'Organisation', text: 'Tutelles, Conseil d’Administration et Direction Générale.' },
  { to: '/agence/mot-du-directeur-general', icon: 'Quotes', title: 'Mot du Directeur Général', text: 'La profession de foi de M. Fabrice Coulibaly.' },
  { to: '/agence/representations', icon: 'MapTrifold', title: 'Nos représentations', text: 'Sept directions territoriales au plus près du réseau.' },
  { to: '/agence/conseils', icon: 'Handshake', title: 'AGEROUTE Conseils', text: 'Notre expertise au service des États africains.' },
]

export default function Agence() {
  return (
    <>
      <PageHeader
        title={t('page.agence.title')}
        eyebrow="Agence de Gestion des Routes"
        lead={agency.lead}
        image={coverImages.agence}
        crumbs={[{ label: t('nav.about') }]}
      />

      {/* ---- Statut ---- */}
      <section className="section" aria-labelledby="statut-title">
        <div className="container split">
          <Reveal className="split__text">
            <span className="eyebrow">Statut</span>
            <h2 id="statut-title">
              <TwoTone title={['Une société d’État', 'au service de la route.']} />
            </h2>
            {agency.status.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
            <p>{agency.extra}</p>
          </Reveal>
          <Reveal as="ul" className="facts" stagger={0.1}>
            {agency.tutelles.map((tu) => (
              <li key={tu.label} className="fact">
                <span className="fact__icon">
                  <Icon name={tu.icon} size={28} weight="light" />
                </span>
                <span>
                  <span className="fact__label">{tu.label}</span>
                  <span className="fact__value">{tu.value}</span>
                </span>
              </li>
            ))}
            <li className="fact fact--iso">
              <img src={about.isoBadges} alt="Certifications ISO 9001, ISO 14001 et ISO 45001 délivrées par SGS" loading="lazy" />
            </li>
          </Reveal>
        </div>
      </section>

      {/* ---- Missions ---- */}
      <section className="section section--paper" id="missions" aria-labelledby="missions-title">
        <div className="container">
          <SectionHead
            id="missions-title"
            layout="row"
            eyebrow="Missions"
            title={['Cinq missions,', 'une seule exigence.']}
            intro="Transparence et rapidité des procédures, efficacité du contrôle, rapidité des paiements : la stratégie qui guide chacune de nos missions."
          />
          <Reveal as="ol" className="steps" stagger={0.08}>
            {missions.map((m, i) => (
              <li key={m.title} className="step">
                <span className="step__num">0{i + 1}</span>
                <Icon name={m.icon} size={32} weight="light" className="step__icon" />
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---- Historique ---- */}
      <section className="section" id="historique" aria-labelledby="histo-title">
        <div className="container history">
          <div className="history__head">
            <SectionHead
              id="histo-title"
              eyebrow="Historique"
              title={['Les raisons', 'd’une création.']}
              intro="De la crise des années 1980 à la création de l’AGEROUTE et du FER, une réforme qui renforce la gouvernance du secteur routier."
            />
          </div>
          <Timeline items={agency.history} />
        </div>
      </section>

      {/* ---- QHSE ---- */}
      <section className="section section--navy on-dark" aria-labelledby="qhse-title">
        <div className="container">
          <SectionHead id="qhse-title" layout="row" eyebrow={qhse.eyebrow} title={qhse.title} intro={qhse.text} />
          <Reveal as="ul" className="pillars" stagger={0.1}>
            {qhse.points.map((p) => (
              <li key={p.title} className="pillar">
                <Icon name={p.icon} size={40} weight="light" />
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </Reveal>
          <div className="btn-row">
            <Button href={externalLinks.qhsePdf} icon="DownloadSimple">
              Télécharger la politique QHSE
            </Button>
          </div>
        </div>
      </section>

      {/* ---- Pour aller plus loin ---- */}
      <section className="section" aria-labelledby="more-title">
        <div className="container">
          <h2 id="more-title" className="sr-only">
            Pour aller plus loin
          </h2>
          <Reveal as="ul" className="link-cards" stagger={0.08}>
            {subPages.map((s) => (
              <li key={s.to}>
                <Link to={s.to} className="link-card">
                  <Icon name={s.icon} size={32} weight="light" />
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <span className="link-card__go">
                    <Icon name="ArrowRight" size={20} weight="bold" />
                  </span>
                </Link>
              </li>
            ))}
          </Reveal>
          <p className="sr-only">Directeur Général : {director.name}</p>
        </div>
      </section>
    </>
  )
}
