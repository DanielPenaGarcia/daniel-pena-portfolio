import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub, faLinkedinIn } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope, faLocationDot } from '@fortawesome/free-solid-svg-icons'
import { profile } from '../data/portfolio'
import { useLanguage } from '../i18n/LanguageContext'

export function Contact() {
  const { copy } = useLanguage()

  return (
    <section className="contact-section section-shell" id="contacto" aria-labelledby="contact-title">
      <div className="contact-copy">
        <p>{copy.contact.eyebrow}</p>
        <h2 id="contact-title">{copy.contact.title}</h2>
        <span>{copy.contact.description}</span>
        <a className="button button-primary" href={`mailto:${profile.email}`}>
          <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" />
          {profile.email}
        </a>
      </div>

      <div className="contact-links">
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label={copy.contact.githubLabel}>
          <span><FontAwesomeIcon icon={faGithub} /></span>
          <div><small>{copy.contact.githubDescription}</small><strong>GitHub</strong></div>
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label={copy.contact.linkedinLabel}>
          <span><FontAwesomeIcon icon={faLinkedinIn} /></span>
          <div><small>{copy.contact.linkedinDescription}</small><strong>LinkedIn</strong></div>
        </a>
        <div className="contact-location">
          <span><FontAwesomeIcon icon={faLocationDot} /></span>
          <div><small>{copy.contact.locationLabel}</small><strong>{copy.location}</strong></div>
        </div>
      </div>
    </section>
  )
}
