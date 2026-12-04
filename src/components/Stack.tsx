import { technologyGroups } from '../data/technologies'
import { BrandIcon } from './BrandIcon'
import { SectionHeading } from './SectionHeading'

export function Stack() {
  return (
    <section className="content-section section-shell" id="stack" aria-labelledby="stack-title">
      <SectionHeading
        id="stack-title"
        eyebrow="02 · Stack"
        title="Tecnologías que conecto con intención."
        description="Herramientas utilizadas en desarrollo de producto, agrupadas por el papel que cumplen dentro del sistema."
      />

      <div className="stack-grid">
        {technologyGroups.map((group) => (
          <article className="stack-group" key={group.title}>
            <div className="stack-group-heading">
              <h3>{group.title}</h3>
              <p>{group.description}</p>
            </div>
            <ul className="technology-list">
              {group.technologies.map((technology) => (
                <li key={technology.name}>
                  <BrandIcon icon={technology.icon} title={technology.name} />
                  <span>{technology.name}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="engineering-strip" aria-label="Prácticas de ingeniería">
        <span>Ports &amp; Adapters</span>
        <span>Backend for Frontend</span>
        <span>APIs REST</span>
        <span>Procesos asíncronos</span>
        <span>Revisión de código</span>
      </div>
    </section>
  )
}
