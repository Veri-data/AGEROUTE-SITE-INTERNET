import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { company, coverImages } from '../data/site'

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
    ],
  },
  confidentialite: {
    title: 'Politique de confidentialité',
    sections: [
      {
        h: 'Données collectées',
        p: [
          'Le formulaire de contact prépare un e‑mail dans votre propre messagerie : aucune donnée n’est enregistrée sur nos serveurs avant que vous n’envoyiez ce message.',
          'Les informations que vous nous adressez (nom, organisation, e‑mail, téléphone, message) servent uniquement à traiter votre demande.',
        ],
      },
      {
        h: 'Cookies',
        p: [
          'Ce site n’utilise que des cookies et un stockage local techniques, nécessaires à son fonctionnement (par exemple pour mémoriser la fermeture du bandeau d’information). Aucun cookie publicitaire ni de mesure d’audience tierce n’est déposé.',
          'La carte du plan d’accès est fournie par OpenStreetMap, qui peut collecter des données techniques de connexion lors de son affichage.',
          'La vidéo de la page d’accueil est diffusée par le lecteur YouTube en mode confidentialité renforcée (youtube-nocookie.com), qui peut lui aussi collecter des données techniques de connexion.',
        ],
      },
      {
        h: 'Vos droits',
        p: [
          `Conformément à la loi ivoirienne n° 2013‑450 relative à la protection des données à caractère personnel, vous disposez d’un droit d’accès, de rectification et d’opposition. Pour l’exercer, écrivez à ${company.email}.`,
        ],
      },
    ],
  },
}

export default function Legal({ kind }) {
  const c = content[kind]
  return (
    <>
      <PageHeader title={c.title} eyebrow="Informations" image={coverImages.documentation} />
      <section className="section">
        <div className="container legal prose">
          {c.sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.p.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </section>
          ))}
          <p>
            <Link to="/" className="link-arrow">
              Retour à l’accueil
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}
