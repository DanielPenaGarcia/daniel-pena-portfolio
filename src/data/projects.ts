export interface PortfolioProject {
  slug: string
  title: string
  summary: string
  challenge: string
  contribution: string
  technologies: string[]
  image: {
    src: string
    alt: string
  }
  repositoryUrl?: string
  liveUrl?: string
}

// Los proyectos se incorporarán cuando Daniel defina cuáles quiere publicar.
// Mantener este arreglo como fuente única evita mezclar contenido con presentación.
export const projects: PortfolioProject[] = []
