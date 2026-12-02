import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Icon from '../components/Icon'
import Button from '../components/Button'
import Lightbox from '../components/Lightbox'
import TwoTone from '../components/TwoTone'
import NetworkMap from '../components/NetworkMap'
import { network, coverImages, externalLinks } from '../data/site'
import { t } from '../i18n'

function DataTable({ caption, rows }) {
  return (
    <table className="dtable">
      <caption>{caption}</caption>
      <tbody>
        {rows.map((r) => (
          <tr key={r.label}>
            <th scope="row">{r.label}</th>
            <td>{r.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function StateCard({ s, icon }) {
  return (
    <article className="state-card">
      <span className="state-card__icon">
        <Icon name={icon} size={32} weight="light" />
      </span>
      <h3>{s.title}</h3>
      <p>{s.text}</p>
      <ul className="checks">
        {s.points.map((p) => (
          <li key={p}>
            <Icon name="CheckCircle" size={20} weight="fill" /> {p}
          </li>
        ))}
      </ul>
    </article>
  )
}

export default function Reseau() {
  const [open, setOpen] = useState(null)
  const { state, signalisation: sig, bdr, programming: prog } = network
  const inspections = prog.tasks.find((task) => task.label.startsWith('Inspections'))

  return (
    <>
      <PageHeader title={t('page.reseau.title')} eyebrow={t('page.reseau.eyebrow')} lead={network.lead} image={coverImages.reseau} />

      {/* ---- Chiffres ---- */}
      <section className="figures-band" aria-label={t('page.reseau.figures')}>
        <div className="container">
          <Reveal as="dl" className="figures-band__grid" stagger={0.06}>
            {network.figures.map((f) => (
              <div key={f.label}>
                <dd>
                  {f.value}
                  {f.unit && <span>{f.unit}</span>}
                </dd>
                <dt>{f.label}</dt>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---- Étendue ---- */}
      <section className="section" id="etendue" aria-labelledby="etendue-title">
        <div className="container split split--top">
          <div>
            <Reveal>
              <span className="eyebrow">Répartition et cartographie</span>
              <h2 id="etendue-title">
                <TwoTone title={['Près de 82 000 km', 'sous notre responsabilité.']} />
              </h2>
              <p>
                L’ampleur de la tâche se mesure à l’étendue du réseau : 81 996 km, soit 50 % du réseau de l’Union
                Économique et Monétaire Ouest Africaine. Toutes les sous‑préfectures sont accessibles par la route.
              </p>
            </Reveal>
            <Reveal className="tables" delay={0.1}>
              <DataTable caption="Ouvrages : 20 320 au total" rows={network.structures} />
            </Reveal>
            <p className="note">
              <Icon name="Info" size={18} /> {network.classification}
            </p>
            <div className="btn-row">
              <Button to="/reseau#carte" variant="dark" icon="MapTrifold">
                {t('page.reseau.openMap')}
              </Button>
            </div>
          </div>
          <Reveal className="mapcard mapcard--sticky" delay={0.1}>
            <button type="button" className="mapcard__btn" onClick={() => setOpen(0)}>
              <img src={network.map} alt="Carte du réseau routier de Côte d’Ivoire" loading="lazy" />
              <span className="mapcard__zoom">
                <Icon name="MagnifyingGlass" size={20} weight="bold" /> Agrandir la carte
              </span>
            </button>
            <div className="mapcard__foot">
              <p>Explorez le réseau en détail sur notre système d’information géographique.</p>
              <Button href={externalLinks.sig} size="sm" icon="ArrowUpRight">
                SIG AGEROUTE
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- Carte interactive ---- */}
      <section className="section section--paper" id="carte" aria-labelledby="carte-title">
        <div className="container">
          <SectionHead
            id="carte-title"
            layout="row"
            eyebrow={t('page.reseau.map.eyebrow')}
            title={[t('page.reseau.map.title.1'), t('page.reseau.map.title.2')]}
            intro={t('page.reseau.map.intro')}
          />
          <NetworkMap />
        </div>
      </section>

      {/* ---- Routes revêtues ---- */}
      <span id="etat" aria-hidden="true" />
      <section className="section" id="routes-revetues" aria-labelledby="revetues-title">
        <div className="container">
          <SectionHead
            id="revetues-title"
            layout="row"
            eyebrow="Routes revêtues"
            title={['7 500 km de routes bitumées', 'à préserver et renforcer.']}
            intro="Les dégradations résultent du vieillissement des chaussées, des surcharges et d’un entretien périodique insuffisant. Les relevés guident nos priorités."
          />
          <div className="network-split">
            <Reveal>
              <StateCard s={state.paved} icon="RoadHorizon" />
            </Reveal>
            <Reveal className="tables" delay={0.1}>
              <DataTable caption="Routes bitumées par classe : 7 500 km" rows={network.paved} />
            </Reveal>
          </div>
          <Reveal className="priorities">
            <table className="dtable">
              <caption>Axes revêtus prioritaires à renforcer</caption>
              <thead>
                <tr>
                  <th scope="col">Axe</th>
                  <th scope="col">Longueur</th>
                  <th scope="col">Coût</th>
                </tr>
              </thead>
              <tbody>
                {state.priorities.map((r) => (
                  <tr key={r.axis}>
                    <th scope="row">{r.axis}</th>
                    <td>{r.km} km</td>
                    <td>{r.cost} Mds F CFA</td>
                  </tr>
                ))}
                <tr className="dtable__total">
                  <th scope="row">Total</th>
                  <td>1 271 km</td>
                  <td>191 Mds F CFA</td>
                </tr>
              </tbody>
            </table>
            <p className="note">
              <Icon name="Info" size={18} /> {state.source}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---- Routes en terre ---- */}
      <section className="section section--paper" id="routes-en-terre" aria-labelledby="terre-title">
        <div className="container">
          <SectionHead
            id="terre-title"
            layout="row"
            eyebrow="Routes en terre"
            title={['74 500 km de routes et pistes', 'au cœur des territoires.']}
            intro="Routes de desserte, pistes rurales et agricoles : le réseau en terre désenclave les villages et achemine les récoltes vers les marchés."
          />
          <div className="network-split">
            <Reveal>
              <StateCard s={state.earth} icon="Path" />
            </Reveal>
            <Reveal className="tables" delay={0.1}>
              <DataTable caption="Routes en terre par classe : 74 500 km" rows={network.earth} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---- Programmation des travaux ---- */}
      <section className="section" id="programmation" aria-labelledby="prog-title">
        <div className="container split">
          <Reveal className="split__text">
            <span className="eyebrow">Programmation des travaux</span>
            <h2 id="prog-title">
              <TwoTone title={['L’étude de gestion', 'du réseau.']} />
            </h2>
            <p>{prog.text}</p>
            <p className="note">
              <Icon name="Info" size={18} /> {prog.extra}
            </p>
          </Reveal>
          <Reveal variant="clip" className="split__media media-badge">
            <img src={prog.image} alt="Engins de terrassement sur un chantier de route en terre" loading="lazy" />
            {inspections && (
              <span className="media-badge__tag">
                <strong>{inspections.value} km</strong>
                d’inspections du réseau programmées
              </span>
            )}
          </Reveal>
        </div>
        <div className="container">
          <Reveal as="ul" className="tasks" stagger={0.04}>
            {prog.tasks.map((task) => (
              <li key={task.label} className="task">
                <span className="task__value">
                  {task.value}
                  <small>{task.unit}</small>
                </span>
                <span className="task__label">{task.label}</span>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---- Feux tricolores ---- */}
      <span id="signalisation" aria-hidden="true" />
      <section className="section section--paper" id="feux-tricolores" aria-labelledby="sig-title">
        <div className="container split">
          <Reveal variant="clip" className="split__media">
            <img src={sig.image} alt="Feux tricolores à un carrefour d’Abidjan" loading="lazy" />
          </Reveal>
          <Reveal className="split__text">
            <span className="eyebrow">Feux tricolores et signalisation</span>
            <h2 id="sig-title">
              <TwoTone title={['Des feux qui rythment', 'la ville.']} />
            </h2>
            <p>{sig.text}</p>
            <p>{sig.text2}</p>
          </Reveal>
        </div>
        <div className="container">
          <Reveal as="ol" className="growth" stagger={0.08}>
            {sig.timeline.map((step) => (
              <li key={step.year}>
                <span className="growth__value">{step.value}</span>
                <span className="growth__label">{step.label}</span>
                <span className="growth__year">{step.year}</span>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---- Banque de données ---- */}
      <section className="section section--navy on-dark" id="banque-de-donnees" aria-labelledby="bdr-title">
        <div className="container">
          <SectionHead
            id="bdr-title"
            layout="row"
            eyebrow="Banque de données routières"
            title={['Un outil de gestion', 'efficace et précis.']}
            intro={bdr.text}
          />
          <Reveal as="ul" className="pillars pillars--4" stagger={0.08}>
            {bdr.blocks.map((b) => (
              <li key={b.title} className="pillar">
                <Icon name={b.icon} size={40} weight="light" />
                <h3>{b.title}</h3>
                <ul>
                  {b.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </li>
            ))}
          </Reveal>
          <div className="btn-row">
            <Button href={externalLinks.sig} icon="ArrowUpRight">
              Ouvrir le SIG AGEROUTE
            </Button>
            <Button to="/sensibilisation" variant="ghost">
              La route, un bien commun
            </Button>
          </div>
        </div>
      </section>

      <Lightbox
        items={[{ src: network.map, cap: 'Carte du réseau routier de Côte d’Ivoire' }]}
        index={open}
        onClose={() => setOpen(null)}
        onChange={setOpen}
      />
    </>
  )
}
