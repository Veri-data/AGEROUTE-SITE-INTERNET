import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Icon from '../components/Icon'
import Button from '../components/Button'
import { governance, agency, director, representations, coverImages, formatDate } from '../data/site'
import { t } from '../i18n'

function OrgBox({ icon, title, children, tone = '' }) {
  return (
    <div className={`org-box${tone ? ` org-box--${tone}` : ''}`}>
      <span className="org-box__icon">
        <Icon name={icon} size={28} weight="light" />
      </span>
      <div>
        <h3>{title}</h3>
        {children}
      </div>
    </div>
  )
}

/**
 * Organisation (cahier des charges §4, « À propos : missions, organisation ») :
 * gouvernance de la société d'État, de l'actionnaire aux directions territoriales.
 */
export default function Organisation() {
  const g = governance
  return (
    <>
      <PageHeader
        title={t('page.organisation.title')}
        eyebrow={t('page.organisation.eyebrow')}
        lead={g.lead}
        image={coverImages.organisation}
        crumbs={[{ label: t('nav.about'), to: '/agence' }]}
      />

      <section className="section" aria-labelledby="org-title">
        <div className="container">
          <SectionHead
            id="org-title"
            layout="row"
            eyebrow="Gouvernance"
            title={['De l’État actionnaire', 'aux équipes de terrain.']}
            intro="L’AGEROUTE est une société d’État régie par l’Acte uniforme OHADA et par la loi n° 97‑519 du 4 septembre 1997 portant organisation des sociétés d’État."
          />

          <Reveal as="ol" className="org" stagger={0.1}>
            <li className="org__tier">
              <OrgBox icon="Buildings" title={g.shareholder.title} tone="navy">
                <p>{g.shareholder.text}</p>
              </OrgBox>
            </li>
            <li className="org__tier org__tier--2">
              {agency.tutelles.slice(0, 2).map((tu) => (
                <OrgBox key={tu.label} icon={tu.icon} title={tu.label}>
                  <p>{tu.value}</p>
                </OrgBox>
              ))}
            </li>
            <li className="org__tier">
              <OrgBox icon="UsersThree" title={g.board.title} tone="orange">
                <p className="org-box__person">
                  <strong>{g.board.president}</strong>
                  {g.board.role}, depuis le {formatDate(g.board.since)}
                </p>
                <p>{g.board.text}</p>
                <Link to={`/actualites/${g.board.news}`} className="link-arrow">
                  Lire l’actualité de l’élection <Icon name="ArrowRight" size={16} weight="bold" />
                </Link>
              </OrgBox>
            </li>
            <li className="org__tier">
              <OrgBox icon="Briefcase" title={g.management.title} tone="navy">
                <p className="org-box__person">
                  <strong>M. {director.name}</strong>
                  {director.role}
                </p>
                <p>{g.management.text}</p>
                <Link to="/agence/mot-du-directeur-general" className="link-arrow">
                  {t('page.organisation.dgWord')} <Icon name="ArrowRight" size={16} weight="bold" />
                </Link>
              </OrgBox>
            </li>
            <li className="org__tier org__tier--2">
              <OrgBox icon="MapTrifold" title="Sept directions territoriales">
                <p>{representations.lead}</p>
                <ul className="org-box__tags">
                  {representations.zones.map((z) => (
                    <li key={z.zone}>{z.zone}</li>
                  ))}
                </ul>
                <Link to="/agence/representations" className="link-arrow">
                  Nos représentations <Icon name="ArrowRight" size={16} weight="bold" />
                </Link>
              </OrgBox>
              <OrgBox icon="Handshake" title={g.conseils.title}>
                <p>{g.conseils.text}</p>
                <Link to="/agence/conseils" className="link-arrow">
                  Prestations et conseils <Icon name="ArrowRight" size={16} weight="bold" />
                </Link>
              </OrgBox>
            </li>
          </Reveal>

          {g.chartPdf && (
            <div className="btn-row">
              <Button href={g.chartPdf} icon="DownloadSimple">
                {t('page.organisation.chart')}
              </Button>
            </div>
          )}
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="fer-title">
        <div className="container split">
          <Reveal className="split__text">
            <span className="eyebrow">Partenaire institutionnel</span>
            <h2 id="fer-title">{g.partner.title}</h2>
            <p>{g.partner.text}</p>
            <div className="btn-row">
              <Button href={g.partner.href} variant="dark" icon="ArrowUpRight">
                Site du FER
              </Button>
              <Button to="/agence#missions" variant="outline">
                Nos missions
              </Button>
            </div>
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
          </Reveal>
        </div>
      </section>
    </>
  )
}
