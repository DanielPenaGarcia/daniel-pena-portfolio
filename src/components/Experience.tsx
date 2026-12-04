import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBuilding, faCheck } from '@fortawesome/free-solid-svg-icons'
import { experiences } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

export function Experience() {
  return (
    <section className="content-section section-shell" id="experiencia" aria-labelledby="experience-title">
      <SectionHeading
        id="experience-title"
        eyebrow="03 · Experiencia"
        title="Trabajo aplicado a retos reales."
        description="Una trayectoria que combina construcción de producto, evolución de arquitectura y soporte de sistemas en operación."
      />

      <div className="experience-list">
        {experiences.map((experience, index) => (
          <article className="experience-item" key={`${experience.company}-${experience.period}`}>
            <div className="experience-marker" aria-hidden="true">
              <span>{String(index + 1).padStart(2, '0')}</span>
            </div>
            <div className="experience-period">{experience.period}</div>
            <div className="experience-card">
              <div className="experience-card-header">
                <div>
                  <p><FontAwesomeIcon icon={faBuilding} /> {experience.company}</p>
                  <h3>{experience.role}</h3>
                </div>
                <div className="experience-tags" aria-label="Tecnologías utilizadas">
                  {experience.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
              </div>
              <p className="experience-summary">{experience.summary}</p>
              <ul>
                {experience.highlights.map((highlight) => (
                  <li key={highlight}>
                    <FontAwesomeIcon icon={faCheck} aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
