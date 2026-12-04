import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFolderOpen, faImage } from '@fortawesome/free-solid-svg-icons'
import { projects } from '../data/projects'
import { ProjectCard } from './ProjectCard'
import { SectionHeading } from './SectionHeading'

export function Projects() {
  return (
    <section className="content-section section-shell" id="proyectos" aria-labelledby="projects-title">
      <SectionHeading
        id="projects-title"
        eyebrow="04 · Proyectos"
        title="El trabajo merece contexto, no relleno."
        description="Esta sección está lista para documentar el problema, la solución y la contribución técnica de cada proyecto que decidas publicar."
      />

      {projects.length > 0 ? (
        <div className="projects-grid">
          {projects.map((project) => <ProjectCard project={project} key={project.slug} />)}
        </div>
      ) : (
        <div className="projects-empty">
          <div className="projects-empty-visual" aria-hidden="true">
            <FontAwesomeIcon icon={faFolderOpen} />
            <span><FontAwesomeIcon icon={faImage} /></span>
          </div>
          <div>
            <p className="projects-status">Curaduría en curso</p>
            <h3>Los casos de estudio llegarán después.</h3>
            <p>
              Prefiero publicar proyectos con alcance y participación bien definidos. La estructura ya acepta imágenes, tecnologías, enlaces y una explicación completa de cada caso.
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
