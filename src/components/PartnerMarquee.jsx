import { partners } from '../data/site'

/**
 * Bandeau défilant des partenaires techniques et financiers.
 * La liste est dupliquée pour une boucle continue ; la copie est masquée
 * aux lecteurs d'écran. Le défilement s'arrête au survol et au focus.
 */
export default function PartnerMarquee() {
  const row = (hidden) => (
    <ul className="marquee__row" aria-hidden={hidden || undefined}>
      {partners.map((p) => (
        <li key={p.slug}>
          <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            title={p.name}
            tabIndex={hidden ? -1 : undefined}
          >
            <img src={p.logo} alt={hidden ? '' : p.name} loading="lazy" decoding="async" />
          </a>
        </li>
      ))}
    </ul>
  )
  return (
    <div className="marquee">
      <div className="marquee__track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
