import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCodeBranch, faGlobe } from '@fortawesome/free-solid-svg-icons'
import type { PortfolioProject } from '../data/projects'
import { useLanguage } from '../i18n/LanguageContext'

interface ProjectCardProps {
  project: PortfolioProject
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { language, copy } = useLanguage()

  return (
    <article className="project-card">
      <div className="project-image-wrap">
        <img src={project.image.src} alt={project.image.alt[language]} loading="lazy" />
      </div>
      <div className="project-card-body">
        <h3>{project.title[language]}</h3>
        <p>{project.summary[language]}</p>
        <dl>
          <div><dt>{copy.projects.challenge}</dt><dd>{project.challenge[language]}</dd></div>
          <div><dt>{copy.projects.contribution}</dt><dd>{project.contribution[language]}</dd></div>
        </dl>
        <ul aria-label={copy.projects.technologiesLabel}>
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        {(project.repositoryUrl || project.liveUrl) ? (
          <div className="project-links">
            {project.repositoryUrl ? (
              <a href={project.repositoryUrl} target="_blank" rel="noreferrer">
                <FontAwesomeIcon icon={faCodeBranch} /> {copy.projects.code}
              </a>
            ) : null}
            {project.liveUrl ? (
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                <FontAwesomeIcon icon={faGlobe} /> {copy.projects.website}
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  )
}
