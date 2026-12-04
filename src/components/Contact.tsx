import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub, faLinkedinIn } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope, faLocationDot } from '@fortawesome/free-solid-svg-icons'
import { profile } from '../data/portfolio'

export function Contact() {
  return (
    <section className="contact-section section-shell" id="contacto" aria-labelledby="contact-title">
      <div className="contact-copy">
        <p>05 · Contacto</p>
        <h2 id="contact-title">Conversemos sobre lo que quieres construir.</h2>
        <span>
          Si buscas colaboración Full Stack para una aplicación web, una API o la evolución de un sistema existente, escríbeme con un poco de contexto.
        </span>
        <a className="button button-primary" href={`mailto:${profile.email}`}>
          <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" />
          {profile.email}
        </a>
      </div>

      <div className="contact-links">
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="Perfil de Daniel en GitHub">
          <span><FontAwesomeIcon icon={faGithub} /></span>
          <div><small>Código y repositorios</small><strong>GitHub</strong></div>
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Perfil de Daniel en LinkedIn">
          <span><FontAwesomeIcon icon={faLinkedinIn} /></span>
          <div><small>Trayectoria y contacto</small><strong>LinkedIn</strong></div>
        </a>
        <div className="contact-location">
          <span><FontAwesomeIcon icon={faLocationDot} /></span>
          <div><small>Ubicación</small><strong>{profile.location}</strong></div>
        </div>
      </div>
    </section>
  )
}
