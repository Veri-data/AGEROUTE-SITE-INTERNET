/**
 * Titre bicolore : ['Des routes qui relient,', 'des régions qui avancent.']
 * Le second segment prend la couleur d'accent. Une chaîne simple passe telle quelle.
 */
export default function TwoTone({ title }) {
  if (!Array.isArray(title)) return title
  return (
    <>
      {title[0]} <span className="accent">{title[1]}</span>
    </>
  )
}

export const plainTitle = (title) => (Array.isArray(title) ? title.join(' ') : title)
