import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBuilding, faCheck } from '@fortawesome/free-solid-svg-icons'
import { SectionHeading } from './SectionHeading'
import { useLanguage } from '../i18n/LanguageContext'

export function Experience() {
  const { copy } = useLanguage()

  return (
    <section className="content-section section-shell" id="experiencia" aria-labelledby="experience-title">
      <SectionHeading
        id="experience-title"
        eyebrow={copy.experience.eyebrow}
        title={copy.experience.title}
        description={copy.experience.description}
      />

      <div className="experience-list">
        {copy.experience.items.map((experience, index) => (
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
                <div className="experience-tags" aria-label={copy.experience.technologiesLabel}>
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
