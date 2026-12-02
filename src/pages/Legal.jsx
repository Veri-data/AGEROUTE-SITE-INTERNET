import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { company, coverImages } from '../data/site'
import { openPreferences } from '../lib/consent'
import { t } from '../i18n'

const content = {
  mentions: {
    title: 'Mentions légales',
    sections: [
      {
        h: 'Éditeur du site',
        p: [
          `${company.name} (${company.short}), société d’État au capital de 300 000 000 F CFA, régie par la loi n° 97‑519 du 4 septembre 1997 et créée par le décret n° 2001‑592.`,
          `Siège : ${company.address.street}, ${company.address.city}, ${company.address.po}.`,
          `Téléphone : ${company.phones.join(' / ')}. E‑mail : ${company.email}.`,
        ],
      },
      {
        h: 'Directeur de la publication',
        p: ['Le Directeur Général de l’AGEROUTE.'],
      },
      {
        h: 'Hébergement',
        p: ['Les informations relatives à l’hébergeur seront précisées lors de la mise en ligne du site.'],
      },
      {
        h: 'Propriété intellectuelle',
        p: [
          'Les textes, photographies, logos et éléments graphiques de ce site sont la propriété de l’AGEROUTE ou de ses partenaires. Toute reproduction sans autorisation préalable est interdite.',
          'Les logos des partenaires techniques et financiers sont reproduits à titre d’information et restent la propriété de leurs titulaires.',
        ],
      },
      {
        h: 'Données cartographiques',
        p: [
          'Les fonds de carte sont fournis par les contributeurs d’OpenStreetMap (licence ODbL). Les tracés des tronçons présentés sur la carte interactive sont indicatifs ; les données de référence sont celles de la Banque de Données Routières et du SIG AGEROUTE.',
        ],
      },
    ],
  },
  confidentialite: {
    title: 'Politique de confidentialité',
    sections: [
      {
        h: 'Responsable du traitement',
        p: [`${company.name}, ${company.address.street}, ${company.address.city}. Contact : ${company.email}.`],
      },
      {
        h: 'Données collectées',
        p: [
          'Formulaire de contact : nom, organisation, e‑mail, téléphone et message, utilisés uniquement pour traiter votre demande.',
          'Abonnement aux alertes : adresse e‑mail, sujets choisis, fréquence et langue, utilisés uniquement pour vous adresser les alertes demandées. Chaque alerte comporte un lien de désabonnement ; vos données sont supprimées dès votre désinscription.',
          'Lorsque aucun service d’envoi n’est branché, ces formulaires préparent un e‑mail dans votre propre messagerie : aucune donnée n’est alors enregistrée sur nos serveurs avant que vous n’envoyiez ce message.',
        ],
      },
      {
        h: 'Cookies et contenus tiers',
        p: [
          'Les vidéos YouTube et les fonds de carte OpenStreetMap ne sont chargés qu’avec votre accord. Le détail des traceurs et le moyen de modifier vos choix figurent dans la politique de cookies.',
        ],
        link: { to: '/cookies', label: 'Consulter la politique de cookies' },
      },
      {
        h: 'Vos droits',
        p: [
          `Conformément à la loi ivoirienne n° 2013‑450 relative à la protection des données à caractère personnel, vous disposez d’un droit d’accès, de rectification, d’opposition et de suppression. Pour l’exercer, écrivez à ${company.email}. Vous pouvez également saisir l’Autorité de Régulation des Télécommunications/TIC de Côte d’Ivoire (ARTCI).`,
        ],
      },
    ],
  },
  cookies: {
    title: 'Gestion des cookies',
    sections: [
      {
        h: 'Nos principes',
        p: [
          'Aucun cookie publicitaire ni de mesure d’audience tierce n’est déposé. Les contenus fournis par des services tiers (vidéos, cartes) ne sont chargés qu’après votre accord, que vous pouvez donner ou retirer à tout moment. Votre choix est conservé six mois, puis vous est de nouveau demandé.',
        ],
      },
    ],
    table: [
      { name: 'ageroute-consent', who: 'AGEROUTE (stockage local)', purpose: 'Mémoriser vos choix en matière de cookies', duration: '6 mois', cat: 'Nécessaire' },
      { name: 'Lecteur YouTube', who: 'Google (youtube-nocookie.com)', purpose: 'Vidéo de fond de la page d’accueil', duration: 'Selon YouTube', cat: 'Vidéos' },
      { name: 'Fonds de carte', who: 'OpenStreetMap Foundation', purpose: 'Carte interactive du réseau, carte des projets et plan d’accès', duration: 'Aucun cookie ; adresse IP transmise', cat: 'Cartes' },
    ],
  },
}

export default function Legal({ kind }) {
  const c = content[kind]
  return (
    <>
      <PageHeader title={c.title} eyebrow={t('legal.eyebrow')} image={coverImages.documentation} />
      <section className="section">
        <div className="container legal prose">
          {c.sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.p.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              {s.link && (
                <p>
                  <Link to={s.link.to} className="link-arrow">
                    {s.link.label}
                  </Link>
                </p>
              )}
            </section>
          ))}
          {c.table && (
            <section>
              <h2>Traceurs utilisés</h2>
              <div className="table-scroll">
                <table className="dtable dtable--wide">
                  <thead>
                    <tr>
                      <th scope="col">Nom</th>
                      <th scope="col">Émetteur</th>
                      <th scope="col">Finalité</th>
                      <th scope="col">Durée</th>
                      <th scope="col">Catégorie</th>
                    </tr>
                  </thead>
                  <tbody>
                    {c.table.map((r) => (
                      <tr key={r.name}>
                        <th scope="row">{r.name}</th>
                        <td>{r.who}</td>
                        <td>{r.purpose}</td>
                        <td>{r.duration}</td>
                        <td>{r.cat}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>
                <button type="button" className="btn btn--primary" onClick={openPreferences}>
                  <span>{t('cookies.change')}</span>
                </button>
              </p>
            </section>
          )}
          <p>
            <Link to="/" className="link-arrow">
              {t('nav.backHome')}
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}
