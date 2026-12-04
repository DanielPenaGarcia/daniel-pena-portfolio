import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCodeBranch, faMagnifyingGlassChart, faPeopleGroup } from '@fortawesome/free-solid-svg-icons'
import { SectionHeading } from './SectionHeading'
import { useLanguage } from '../i18n/LanguageContext'

const strengthIcons = [faCodeBranch, faMagnifyingGlassChart, faPeopleGroup] as const

export function About() {
  const { copy } = useLanguage()

  return (
    <section className="content-section section-shell" id="perfil" aria-labelledby="about-title">
      <SectionHeading
        id="about-title"
        eyebrow={copy.about.eyebrow}
        title={copy.about.title}
      />

      <div className="about-layout">
        <div className="about-copy">
          <p className="about-lead">
            {copy.about.lead}
          </p>
          <p>
            {copy.about.body}
          </p>
          <dl className="profile-facts" aria-label={copy.about.factsLabel}>
            {copy.about.facts.map((fact) => <div key={fact.term}><dt>{fact.term}</dt><dd>{fact.detail}</dd></div>)}
          </dl>
        </div>

        <div className="strength-list">
          {copy.about.strengths.map((strength, index) => (
            <article className="strength-item" key={strength.title}>
              <span className="strength-icon"><FontAwesomeIcon icon={strengthIcons[index]} /></span>
              <div>
                <h3>{strength.title}</h3>
                <p>{strength.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
