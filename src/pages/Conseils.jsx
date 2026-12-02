import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import Button from '../components/Button'
import CountUp from '../components/CountUp'
import SectionHead from '../components/SectionHead'
import { conseils, coverImages } from '../data/site'
import { t } from '../i18n'

export default function Conseils() {
  return (
    <>
      <PageHeader
        title={t('page.conseils.title')}
        eyebrow="AGEROUTE Conseils"
        lead={conseils.lead}
        image={coverImages.conseils}
        crumbs={[{ label: t('nav.about'), to: '/agence' }]}
      />
      <section className="section">
        <div className="container split split--top">
          <Reveal className="prose">
            <span className="eyebrow">Une expertise certifiée</span>
            <h2>
              Né en 2006, <span className="accent">sollicité par toute l’Afrique.</span>
            </h2>
            {conseils.paragraphs.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </Reveal>
          <Reveal className="stat-card" delay={0.1}>
            <p className="stat-card__value">
              <CountUp value={2006} plain duration={1.4} />
            </p>
            <p className="stat-card__label">Création d’AGEROUTE Conseils</p>
            <hr />
            <p className="stat-card__value">
              <CountUp value={7} duration={1.4} />
            </p>
            <p className="stat-card__label">Pays accompagnés hors de la Côte d’Ivoire</p>
          </Reveal>
        </div>
      </section>
      <section className="section section--paper" aria-labelledby="pays-title">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Interventions</span>
            <h2 id="pays-title">Ce que nous avons accompli</h2>
          </Reveal>
          <Reveal as="ul" className="country-grid" stagger={0.06}>
            {conseils.countries.map((c) => (
              <li key={c.country} className="country">
                <Icon name="GlobeHemisphereWest" size={28} weight="light" />
                <h3>{c.country}</h3>
                <p>{c.work}</p>
              </li>
            ))}
          </Reveal>
          <div className="btn-row">
            <Button to="/contact">Solliciter notre expertise</Button>
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="local-title">
        <div className="container">
          <SectionHead id="local-title" layout="row" eyebrow="Conseils généraux" title={conseils.local.title} intro={conseils.local.intro} />
          <Reveal as="ul" className="pillars pillars--4 pillars--light" stagger={0.08}>
            {conseils.local.domains.map((d) => (
              <li key={d.title} className="pillar">
                <Icon name={d.icon} size={40} weight="light" />
                <h3>{d.title}</h3>
                <ul>
                  {d.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </li>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  )
}
