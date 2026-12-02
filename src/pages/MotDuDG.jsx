import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import Button from '../components/Button'
import { director, coverImages } from '../data/site'
import { t } from '../i18n'

export default function MotDuDG() {
  return (
    <>
      <PageHeader
        title={t('page.dg.title')}
        eyebrow={director.title}
        lead="Bâtir un réseau routier moderne, dense et durable, au service d’une Côte d’Ivoire solidaire."
        image={coverImages.agence}
        crumbs={[{ label: t('nav.about'), to: '/agence' }]}
      />
      <section className="section">
        <div className="container letter">
          <aside className="letter__aside">
            <Reveal variant="clip" className="letter__photo">
              <img src={director.photo} alt={`${director.name}, ${director.role} de l’AGEROUTE`} />
            </Reveal>
            <p className="letter__sign">
              <strong>{director.name}</strong>
              <span>{director.role}</span>
            </p>
          </aside>
          <Reveal as="article" className="letter__body prose">
            <Icon name="Quotes" size={56} weight="fill" className="letter__mark" />
            <h2 className="letter__title">{director.title}</h2>
            {director.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? 'lead' : undefined}>
                {p}
              </p>
            ))}
            <p className="letter__signoff">
              <strong>{director.name}</strong>
              <br />
              {director.role}
            </p>
            <div className="btn-row">
              <Button to="/projets">Découvrir nos projets</Button>
              <Button to="/agence" variant="outline">
                Retour à l’agence
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
