import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBriefcase, faEnvelope, faLocationDot } from '@fortawesome/free-solid-svg-icons'
import { profile } from '../data/portfolio'

export function Hero() {
  return (
    <section className="hero section-shell" id="inicio" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span aria-hidden="true" /> Disponible para nuevos retos</p>
        <h1 id="hero-title">
          Software con estructura.
          <span> Experiencias que funcionan.</span>
        </h1>
        <p className="hero-intro">{profile.intro}</p>
        <p className="hero-location">
          <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" />
          {profile.location}
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#experiencia">
            <FontAwesomeIcon icon={faBriefcase} aria-hidden="true" />
            Ver experiencia
          </a>
          <a className="button button-secondary" href={`mailto:${profile.email}`}>
            <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" />
            Hablemos
          </a>
        </div>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <div className="signal-card signal-card-top">
          <span>Frontend</span>
          <strong>Angular · React</strong>
        </div>
        <div className="code-window">
          <div className="window-bar"><i /><i /><i /></div>
          <pre><code><span>const</span> developer = {'{'}{`\n`}  focus: <b>'impact'</b>,{`\n`}  craft: <b>'clean code'</b>,{`\n`}  mindset: <b>'full stack'</b>{`\n`}{'}'}</code></pre>
        </div>
        <div className="signal-card signal-card-bottom">
          <span>Backend</span>
          <strong>Django · NestJS</strong>
        </div>
        <div className="hero-orbit" />
      </div>
    </section>
  )
}
