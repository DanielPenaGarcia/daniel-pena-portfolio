import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCodeBranch, faGlobe } from '@fortawesome/free-solid-svg-icons'
import type { PortfolioProject } from '../data/projects'

interface ProjectCardProps {
  project: PortfolioProject
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-image-wrap">
        <img src={project.image.src} alt={project.image.alt} loading="lazy" />
      </div>
      <div className="project-card-body">
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <dl>
          <div><dt>Reto</dt><dd>{project.challenge}</dd></div>
          <div><dt>Contribución</dt><dd>{project.contribution}</dd></div>
        </dl>
        <ul aria-label="Tecnologías del proyecto">
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        {(project.repositoryUrl || project.liveUrl) ? (
          <div className="project-links">
            {project.repositoryUrl ? (
              <a href={project.repositoryUrl} target="_blank" rel="noreferrer">
                <FontAwesomeIcon icon={faCodeBranch} /> Código
              </a>
            ) : null}
            {project.liveUrl ? (
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                <FontAwesomeIcon icon={faGlobe} /> Sitio
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  )
}
