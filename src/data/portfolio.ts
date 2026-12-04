export const profile = {
  name: 'Daniel Armando Peña García',
  shortName: 'Daniel Peña',
  role: 'Full Stack Developer',
  location: 'Ciudad Obregón, Sonora, México',
  email: 'dapgpena@gmail.com',
  github: 'https://github.com/DanielPenaGarcia',
  linkedin: 'https://www.linkedin.com/in/daniel-pena-garcia',
  intro:
    'Desarrollo aplicaciones web, APIs e integraciones con una arquitectura clara, pensada para evolucionar sin perder estabilidad.',
} as const

export const navigation = [
  { label: 'Perfil', href: '#perfil' },
  { label: 'Stack', href: '#stack' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Contacto', href: '#contacto' },
] as const

export interface Experience {
  company: string
  role: string
  period: string
  summary: string
  highlights: string[]
  technologies: string[]
}

export const experiences: Experience[] = [
  {
    company: 'Media Aérea',
    role: 'Desarrollador Full Stack',
    period: 'Mayo 2025 — Diciembre 2026',
    summary: 'Arquitectura, migraciones y observabilidad para aplicaciones web en evolución.',
    highlights: [
      'Implementé en Django trazabilidad de solicitudes y manejo centralizado de excepciones para facilitar el diagnóstico de incidentes.',
      'Reorganicé servicios con diseño modular y Ports and Adapters para reducir el acoplamiento con dependencias externas.',
      'Participé en migraciones hacia Angular y NestJS, coordinando trabajo técnico y revisando código del equipo.',
    ],
    technologies: ['Django', 'Angular', 'NestJS', 'Ports & Adapters'],
  },
  {
    company: 'Be Analítica',
    role: 'Desarrollador Full Stack',
    period: 'Agosto 2023 — Mayo 2025',
    summary: 'Productos web, APIs y procesos asíncronos orientados a operación y crecimiento.',
    highlights: [
      'Diseñé endpoints REST reutilizables con filtros y parámetros de consulta, manteniendo una interfaz consistente.',
      'Optimicé consultas en PostgreSQL con TypeORM para recuperar información de múltiples fuentes y soportar volúmenes crecientes.',
      'Desarrollé una cola virtual con NestJS y BullMQ para regular el acceso al proceso de compra en periodos de alta demanda.',
    ],
    technologies: ['Angular', 'NestJS', 'PostgreSQL', 'BullMQ'],
  },
  {
    company: 'Emcorsoft',
    role: 'Practicante de desarrollo',
    period: 'Octubre 2024 — Febrero 2025',
    summary: 'Mantenimiento de aplicaciones e integraciones con servicios externos.',
    highlights: [
      'Diagnostiqué y resolví incidencias en aplicaciones en producción, atendiendo causas recurrentes.',
      'Implementé autenticación con Google mediante OAuth 2.0.',
      'Integré calendarios de Microsoft Azure con manejo de conflictos y errores de conexión.',
    ],
    technologies: ['OAuth 2.0', 'Microsoft Azure', 'APIs', 'Soporte a producción'],
  },
]
