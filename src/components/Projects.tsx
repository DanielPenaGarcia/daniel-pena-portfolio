import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFolderOpen, faImage } from '@fortawesome/free-solid-svg-icons'
import { projects } from '../data/projects'
import { ProjectCard } from './ProjectCard'
import { SectionHeading } from './SectionHeading'
import { useLanguage } from '../i18n/LanguageContext'

export function Projects() {
  const { copy } = useLanguage()

  return (
    <section className="content-section section-shell" id="proyectos" aria-labelledby="projects-title">
      <SectionHeading
        id="projects-title"
        eyebrow={copy.projects.eyebrow}
        title={copy.projects.title}
        description={copy.projects.description}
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
            <p className="projects-status">{copy.projects.status}</p>
            <h3>{copy.projects.emptyTitle}</h3>
            <p>{copy.projects.emptyBody}</p>
          </div>
        </div>
      )}
    </section>
  )
}
