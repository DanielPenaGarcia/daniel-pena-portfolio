export interface PortfolioProject {
  slug: string
  title: Record<'es' | 'en', string>
  summary: Record<'es' | 'en', string>
  challenge: Record<'es' | 'en', string>
  contribution: Record<'es' | 'en', string>
  technologies: string[]
  image: {
    src: string
    alt: Record<'es' | 'en', string>
  }
  repositoryUrl?: string
  liveUrl?: string
}

// Los proyectos se incorporarán cuando Daniel defina cuáles quiere publicar.
// Mantener este arreglo como fuente única evita mezclar contenido con presentación.
export const projects: PortfolioProject[] = []
