import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import Button from '../components/Button'
import TaglineReveal from '../components/TaglineReveal'
import { awareness, coverImages } from '../data/site'
import { t } from '../i18n'

export default function Sensibilisation() {
  return (
    <>
      <PageHeader
        title={t('page.sensibilisation.title')}
        eyebrow="Sensibilisation"
        lead={awareness.lead}
        image={coverImages.sensibilisation}
        crumbs={[{ label: t('page.reseau.title'), to: '/reseau' }]}
      />
      <section className="section">
        <div className="container">
          <Reveal className="intro-block">
            <span className="eyebrow">Ensemble, préservons nos routes</span>
            <p className="intro-block__text">{awareness.intro}</p>
          </Reveal>
          <Reveal as="ul" className="aware-grid" stagger={0.05}>
            {awareness.items.map((it, i) => (
              <li key={it.title} className="aware">
                <span className="aware__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="aware__icon">
                  <Icon name={it.icon} size={28} weight="light" />
                </span>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>
      <TaglineReveal
        id="aware-tagline"
        eyebrow="Notre appel"
        lines={['Ensemble, entretenons les routes :', 'elles sont *les veines et les artères* du pays.']}
      />
      <section className="section section--paper section--tight">
        <div className="container notice">
          <Icon name="Megaphone" size={32} weight="light" />
          <p>{awareness.outro}</p>
          <Button to="/contact" variant="dark">
            Signaler un problème
          </Button>
        </div>
      </section>
    </>
  )
}
