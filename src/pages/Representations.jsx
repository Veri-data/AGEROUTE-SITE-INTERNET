import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import Button from '../components/Button'
import Lightbox from '../components/Lightbox'
import { representations, coverImages, company, telHref } from '../data/site'
import { t } from '../i18n'

export default function Representations() {
  const [open, setOpen] = useState(null)
  return (
    <>
      <PageHeader
        title={t('page.representations.title')}
        eyebrow="Couverture nationale"
        lead={representations.lead}
        image={coverImages.reseau}
        crumbs={[{ label: t('nav.about'), to: '/agence' }]}
      />
      <section className="section">
        <div className="container split split--top">
          <div>
            <Reveal>
              <span className="eyebrow">Directions territoriales de zone</span>
              <h2>
                Sept zones, <span className="accent">un seul réseau.</span>
              </h2>
              <p>{representations.text}</p>
            </Reveal>
            <Reveal as="ul" className="zones" stagger={0.06}>
              {representations.zones.map((z, i) => (
                <li key={z.zone} className="zone">
                  <span className="zone__num">0{i + 1}</span>
                  <span>
                    <strong>{z.zone}</strong>
                    <span>
                      <Icon name="MapPin" size={14} weight="fill" /> {z.city}
                    </span>
                  </span>
                </li>
              ))}
            </Reveal>
          </div>
          <Reveal className="mapcard" delay={0.1}>
            <button type="button" className="mapcard__btn" onClick={() => setOpen(0)}>
              <img src={representations.map} alt="Carte de la régionalisation de l’AGEROUTE, avril 2022" loading="lazy" />
              <span className="mapcard__zoom">
                <Icon name="MagnifyingGlass" size={20} weight="bold" /> Agrandir la carte
              </span>
            </button>
            <p className="mapcard__cap">Régionalisation AGEROUTE, carte du 8 avril 2022.</p>
          </Reveal>
        </div>
      </section>
      <section className="section section--paper section--tight">
        <div className="container notice">
          <Icon name="Phone" size={32} weight="light" />
          <p>
            Pour joindre une direction territoriale, contactez le standard du siège au{' '}
            <a href={telHref(company.phones[0])}>{company.phones[0]}</a>.
          </p>
          <Button to="/contact" variant="dark">
            Nous écrire
          </Button>
        </div>
      </section>
      <Lightbox
        items={[{ src: representations.map, cap: 'Régionalisation AGEROUTE, carte du 8 avril 2022' }]}
        index={open}
        onClose={() => setOpen(null)}
        onChange={setOpen}
      />
    </>
  )
}
