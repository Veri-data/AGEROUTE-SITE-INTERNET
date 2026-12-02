import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Icon from '../components/Icon'
import Button from '../components/Button'
import Lightbox from '../components/Lightbox'
import TwoTone from '../components/TwoTone'
import { network, coverImages, externalLinks } from '../data/site'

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

export default function Reseau() {
  const [open, setOpen] = useState(null)
  const { state, signalisation: sig, bdr, programming: prog } = network

  return (
    <>
      <PageHeader
        title="Le réseau routier ivoirien"
        eyebrow="Gestion du réseau"
        lead={network.lead}
        image={coverImages.reseau}
      />

      {/* ---- Chiffres ---- */}
      <section className="figures-band" aria-label="Le réseau en chiffres">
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
              <DataTable caption="Routes bitumées : 7 500 km" rows={network.paved} />
              <DataTable caption="Routes en terre : 74 500 km" rows={network.earth} />
              <DataTable caption="Ouvrages : 20 320 au total" rows={network.structures} />
            </Reveal>
            <p className="note">
              <Icon name="Info" size={18} /> {network.classification}
            </p>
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

      {/* ---- État du réseau ---- */}
      <section className="section section--paper" id="etat" aria-labelledby="etat-title">
        <div className="container">
          <SectionHead
            id="etat-title"
            layout="row"
            eyebrow="État et évolution"
            title={['Surveiller pour mieux', 'programmer l’entretien.']}
            intro="Les dégradations résultent du vieillissement des chaussées, des surcharges et d’un entretien périodique insuffisant. Les relevés guident nos priorités."
          />
          <Reveal className="state-grid" stagger={0.1}>
            {[state.earth, state.paved].map((s, i) => (
              <article key={s.title} className="state-card">
                <span className="state-card__icon">
                  <Icon name={i === 0 ? 'Path' : 'RoadHorizon'} size={32} weight="light" />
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
            ))}
          </Reveal>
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

      {/* ---- Programmation des travaux ---- */}
      <section className="section" id="programmation" aria-labelledby="prog-title">
        <div className="container">
          <SectionHead
            id="prog-title"
            layout="row"
            eyebrow="Programmation des travaux"
            title={['L’étude de gestion', 'du réseau.']}
            intro={prog.text}
          />
          <Reveal as="ul" className="tasks" stagger={0.04}>
            {prog.tasks.map((t) => (
              <li key={t.label} className="task">
                <span className="task__value">
                  {t.value}
                  <small>{t.unit}</small>
                </span>
                <span className="task__label">{t.label}</span>
              </li>
            ))}
          </Reveal>
          <p className="note">
            <Icon name="Info" size={18} /> {prog.extra}
          </p>
        </div>
      </section>

      {/* ---- Signalisation ---- */}
      <section className="section section--paper" id="signalisation" aria-labelledby="sig-title">
        <div className="container split">
          <Reveal variant="clip" className="split__media">
            <img src={sig.image} alt="Feux tricolores à un carrefour d’Abidjan" loading="lazy" />
          </Reveal>
          <Reveal className="split__text">
            <span className="eyebrow">Signalisation routière</span>
            <h2 id="sig-title">
              <TwoTone title={['Des feux qui rythment', 'la ville.']} />
            </h2>
            <p>{sig.text}</p>
            <p>{sig.text2}</p>
          </Reveal>
        </div>
        <div className="container">
          <Reveal as="ol" className="growth" stagger={0.08}>
            {sig.timeline.map((t) => (
              <li key={t.year}>
                <span className="growth__value">{t.value}</span>
                <span className="growth__label">{t.label}</span>
                <span className="growth__year">{t.year}</span>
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
