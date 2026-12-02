import Reveal from './Reveal'
import AnimatedTitle from './AnimatedTitle'

/**
 * En-tête de section.
 * layout="stack" : surtitre, titre, introduction empilés.
 * layout="row"   : titre à gauche, introduction (et lien) à droite.
 * Le titre entre mot par mot ; le reste apparaît en fondu.
 */
export default function SectionHead({
  eyebrow,
  title,
  intro,
  align = 'left',
  layout = 'stack',
  as = 'h2',
  aside,
  id,
}) {
  const cls = [
    'section-head',
    align === 'center' && 'section-head--center',
    layout === 'row' && 'section-head--row',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={cls}>
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <AnimatedTitle as={as} id={id} title={title} />
      </div>
      {(intro || aside) && (
        <Reveal delay={0.2}>
          {intro && <p className="section-head__intro">{intro}</p>}
          {aside && <div className="section-head__aside">{aside}</div>}
        </Reveal>
      )}
    </div>
  )
}
