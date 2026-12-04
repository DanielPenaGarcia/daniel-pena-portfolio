import { technologyGroups } from '../data/technologies'
import { BrandIcon } from './BrandIcon'
import { SectionHeading } from './SectionHeading'
import { useLanguage } from '../i18n/LanguageContext'

export function Stack() {
  const { copy } = useLanguage()

  return (
    <section className="content-section section-shell" id="stack" aria-labelledby="stack-title">
      <SectionHeading
        id="stack-title"
        eyebrow={copy.stack.eyebrow}
        title={copy.stack.title}
        description={copy.stack.description}
      />

      <div className="stack-grid">
        {technologyGroups.map((group, groupIndex) => (
          <article className="stack-group" key={group.id}>
            <div className="stack-group-heading">
              <h3>{copy.stack.groups[groupIndex].title}</h3>
              <p>{copy.stack.groups[groupIndex].description}</p>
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

      <div className="engineering-strip" aria-label={copy.stack.practicesLabel}>
        {copy.stack.practices.map((practice) => <span key={practice}>{practice}</span>)}
      </div>
    </section>
  )
}
