import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import Button from '../components/Button'
import { documents, coverImages, formatDate, qhse } from '../data/site'

export default function Documentation() {
  return (
    <>
      <PageHeader
        title="Documentation"
        eyebrow="Publications"
        lead="Rapports environnementaux et sociaux, plans de réinstallation, règlements et politique QHSE, en accès libre."
        image={coverImages.documentation}
        crumbs={[{ label: 'Actualités', to: '/actualites' }]}
      />
      <section className="section">
        <div className="container ao">
          <Reveal as="ul" className="docs" stagger={0.05}>
            {documents.map((d) => (
              <li key={d.title}>
                <a href={d.url} target="_blank" rel="noopener noreferrer" className="doc">
                  <span className="doc__icon">
                    <Icon name={d.pdf ? 'FilePdf' : 'FileText'} size={28} weight="light" />
                  </span>
                  <span className="doc__body">
                    <span className="tender__meta">
                      <span className="tender__cat">{d.cat}</span>
                      {d.date && <time dateTime={d.date}>{formatDate(d.date)}</time>}
                    </span>
                    <span className="doc__title">{d.title}</span>
                  </span>
                  <span className="doc__go">
                    <Icon name={d.pdf ? 'DownloadSimple' : 'ArrowUpRight'} size={20} weight="bold" />
                    <span className="sr-only">{d.pdf ? 'Télécharger le PDF' : 'Consulter'} (nouvel onglet)</span>
                  </span>
                </a>
              </li>
            ))}
          </Reveal>
          <aside className="ao__aside">
            <Reveal className="aside-card aside-card--image">
              <img src={qhse.banner} alt="Audit QHSE de l’AGEROUTE" loading="lazy" />
              <h2>Politique QHSE</h2>
              <p>Nos engagements qualité, hygiène, sécurité et environnement, signés par la Direction Générale.</p>
              <Button href="https://ageroute.ci/media/files/532/politiqueqhse.pdf" size="sm" icon="DownloadSimple">
                Télécharger le PDF
              </Button>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  )
}
