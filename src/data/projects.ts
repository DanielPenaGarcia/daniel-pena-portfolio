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

// Mantener este arreglo como fuente única evita mezclar contenido con presentación.
export const projects: PortfolioProject[] = [
  {
    slug: 'forward-pro',
    title: {
      es: 'Forward Pro',
      en: 'Forward Pro',
    },
    summary: {
      es: 'Panel administrativo para centralizar correos entrantes y organizar su distribución mediante proveedores, familias y reglas configurables.',
      en: 'An administration dashboard that centralizes incoming email and organizes its distribution through providers, families, and configurable rules.',
    },
    challenge: {
      es: 'Transformar un buzón operativo en un flujo consultable, con filtros para localizar mensajes por familia y proveedor.',
      en: 'Turn an operational inbox into a searchable workflow with filters for locating messages by family and provider.',
    },
    contribution: {
      es: 'Construcción de la experiencia web con Next.js y shadcn/ui: bandeja de entrada, filtros y módulos administrativos para proveedores, usuarios, familias y reglas.',
      en: 'Built the web experience with Next.js and shadcn/ui, including the inbox, filters, and administration modules for providers, users, families, and rules.',
    },
    technologies: ['Next.js', 'React', 'shadcn/ui', 'Vercel'],
    image: {
      src: `${import.meta.env.BASE_URL}images/projects/forward-pro/cover.webp`,
      alt: {
        es: 'Bandeja de entrada de Forward Pro con correos de ejemplo y filtros por familia y proveedor.',
        en: 'Forward Pro inbox with sample emails and filters by family and provider.',
      },
    },
    liveUrl: 'https://forward-pro-azure.vercel.app/',
  },
]
