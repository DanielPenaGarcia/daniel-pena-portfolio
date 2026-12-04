import type { Experience } from '../data/portfolio'

export type Language = 'es' | 'en'

export interface PortfolioCopy {
  htmlLang: string
  metaTitle: string
  metaDescription: string
  skipLink: string
  languageSelector: string
  menu: { open: string; close: string; navigation: string; home: string }
  navigation: Array<{ label: string; href: string }>
  location: string
  hero: {
    eyebrow: string
    title: string
    accent: string
    intro: string
    experienceAction: string
    contactAction: string
    frontend: string
    backend: string
  }
  about: {
    eyebrow: string
    title: string
    lead: string
    body: string
    factsLabel: string
    facts: Array<{ term: string; detail: string }>
    strengths: Array<{ title: string; description: string }>
  }
  stack: {
    eyebrow: string
    title: string
    description: string
    groups: Array<{ title: string; description: string }>
    practicesLabel: string
    practices: string[]
  }
  experience: {
    eyebrow: string
    title: string
    description: string
    technologiesLabel: string
    items: Experience[]
  }
  projects: {
    eyebrow: string
    title: string
    description: string
    status: string
    emptyTitle: string
    emptyBody: string
    challenge: string
    contribution: string
    technologiesLabel: string
    code: string
    website: string
  }
  contact: {
    eyebrow: string
    title: string
    description: string
    githubLabel: string
    githubDescription: string
    linkedinLabel: string
    linkedinDescription: string
    locationLabel: string
  }
  footer: string
}

const es: PortfolioCopy = {
  htmlLang: 'es',
  metaTitle: 'Daniel Peña García · Full Stack Developer',
  metaDescription: 'Portfolio de Daniel Armando Peña García, desarrollador Full Stack especializado en aplicaciones web, APIs y arquitectura de software.',
  skipLink: 'Saltar al contenido',
  languageSelector: 'Seleccionar idioma',
  menu: { open: 'Abrir menú', close: 'Cerrar menú', navigation: 'Navegación principal', home: 'inicio' },
  navigation: [
    { label: 'Perfil', href: '#perfil' },
    { label: 'Stack', href: '#stack' },
    { label: 'Experiencia', href: '#experiencia' },
    { label: 'Proyectos', href: '#proyectos' },
    { label: 'Contacto', href: '#contacto' },
  ],
  location: 'Ciudad Obregón, Sonora, México',
  hero: {
    eyebrow: 'Full Stack · Web · APIs',
    title: 'Software con estructura.',
    accent: 'Experiencias que funcionan.',
    intro: 'Desarrollo aplicaciones web, APIs e integraciones con una arquitectura clara, pensada para evolucionar sin perder estabilidad.',
    experienceAction: 'Ver experiencia',
    contactAction: 'Hablemos',
    frontend: 'Frontend',
    backend: 'Backend',
  },
  about: {
    eyebrow: '01 · Perfil',
    title: 'Pienso en el sistema completo, no solo en la pantalla.',
    lead: 'Soy Daniel, desarrollador Full Stack con experiencia profesional desde 2023 creando y manteniendo productos web de extremo a extremo.',
    body: 'He trabajado en interfaces reutilizables, APIs REST, consultas relacionales, procesos asíncronos e integraciones externas. Me interesa que cada decisión técnica haga el software más claro de operar y más sencillo de cambiar.',
    factsLabel: 'Datos profesionales',
    facts: [
      { term: 'Experiencia', detail: 'Desde 2023' },
      { term: 'Perspectiva', detail: 'Full Stack' },
      { term: 'Idioma', detail: 'Inglés avanzado' },
    ],
    strengths: [
      { title: 'Arquitectura que evoluciona', description: 'Diseño modular, Ports and Adapters y separación de responsabilidades para reducir acoplamiento.' },
      { title: 'Diagnóstico con contexto', description: 'Trazabilidad, manejo centralizado de errores y atención de incidentes con foco en causas recurrentes.' },
      { title: 'Construcción en equipo', description: 'Revisión de código, coordinación técnica y acompañamiento durante migraciones de arquitectura.' },
    ],
  },
  stack: {
    eyebrow: '02 · Stack',
    title: 'Tecnologías que conecto con intención.',
    description: 'Herramientas utilizadas en desarrollo de producto, agrupadas por el papel que cumplen dentro del sistema.',
    groups: [
      { title: 'Frontend', description: 'Interfaces web, componentes y experiencias responsivas.' },
      { title: 'Backend', description: 'Servicios, APIs y lógica de negocio mantenible.' },
      { title: 'Datos e integraciones', description: 'Persistencia, autenticación y conexión con plataformas.' },
    ],
    practicesLabel: 'Prácticas de ingeniería',
    practices: ['Ports & Adapters', 'Backend for Frontend', 'APIs REST', 'Procesos asíncronos', 'Revisión de código'],
  },
  experience: {
    eyebrow: '03 · Experiencia',
    title: 'Trabajo aplicado a retos reales.',
    description: 'Una trayectoria que combina construcción de producto, evolución de arquitectura y soporte de sistemas en operación.',
    technologiesLabel: 'Tecnologías utilizadas',
    items: [
      {
        company: 'Media Aérea', role: 'Desarrollador Full Stack', period: 'Mayo 2025 — Diciembre 2026',
        summary: 'Arquitectura, migraciones y observabilidad para aplicaciones web en evolución.',
        highlights: [
          'Implementé en Django trazabilidad de solicitudes y manejo centralizado de excepciones para facilitar el diagnóstico de incidentes.',
          'Reorganicé servicios con diseño modular y Ports and Adapters para reducir el acoplamiento con dependencias externas.',
          'Participé en migraciones hacia Angular y NestJS, coordinando trabajo técnico y revisando código del equipo.',
        ],
        technologies: ['Django', 'Angular', 'NestJS', 'Ports & Adapters'],
      },
      {
        company: 'Be Analítica', role: 'Desarrollador Full Stack', period: 'Agosto 2023 — Mayo 2025',
        summary: 'Productos web, APIs y procesos asíncronos orientados a operación y crecimiento.',
        highlights: [
          'Diseñé endpoints REST reutilizables con filtros y parámetros de consulta, manteniendo una interfaz consistente.',
          'Optimicé consultas en PostgreSQL con TypeORM para recuperar información de múltiples fuentes y soportar volúmenes crecientes.',
          'Desarrollé una cola virtual con NestJS y BullMQ para regular el acceso al proceso de compra en periodos de alta demanda.',
        ],
        technologies: ['Angular', 'NestJS', 'PostgreSQL', 'BullMQ'],
      },
      {
        company: 'Emcorsoft', role: 'Practicante de desarrollo', period: 'Octubre 2024 — Febrero 2025',
        summary: 'Mantenimiento de aplicaciones e integraciones con servicios externos.',
        highlights: [
          'Diagnostiqué y resolví incidencias en aplicaciones en producción, atendiendo causas recurrentes.',
          'Implementé autenticación con Google mediante OAuth 2.0.',
          'Integré calendarios de Microsoft Azure con manejo de conflictos y errores de conexión.',
        ],
        technologies: ['OAuth 2.0', 'Microsoft Azure', 'APIs', 'Soporte a producción'],
      },
    ],
  },
  projects: {
    eyebrow: '04 · Proyectos', title: 'El trabajo merece contexto, no relleno.',
    description: 'Esta sección está lista para documentar el problema, la solución y la contribución técnica de cada proyecto que decidas publicar.',
    status: 'Curaduría en curso', emptyTitle: 'Los casos de estudio llegarán después.',
    emptyBody: 'Prefiero publicar proyectos con alcance y participación bien definidos. La estructura ya acepta imágenes, tecnologías, enlaces y una explicación completa de cada caso.',
    challenge: 'Reto', contribution: 'Contribución', technologiesLabel: 'Tecnologías del proyecto', code: 'Código', website: 'Sitio',
  },
  contact: {
    eyebrow: '05 · Contacto', title: 'Conversemos sobre lo que quieres construir.',
    description: 'Si buscas colaboración Full Stack para una aplicación web, una API o la evolución de un sistema existente, escríbeme con un poco de contexto.',
    githubLabel: 'Perfil de Daniel en GitHub', githubDescription: 'Código y repositorios',
    linkedinLabel: 'Perfil de Daniel en LinkedIn', linkedinDescription: 'Trayectoria y contacto', locationLabel: 'Ubicación',
  },
  footer: 'Diseñado y desarrollado con React + TypeScript.',
}

const en: PortfolioCopy = {
  htmlLang: 'en',
  metaTitle: 'Daniel Peña García · Full Stack Developer',
  metaDescription: 'Portfolio of Daniel Armando Peña García, a Full Stack Developer focused on web applications, APIs, and software architecture.',
  skipLink: 'Skip to content',
  languageSelector: 'Select language',
  menu: { open: 'Open menu', close: 'Close menu', navigation: 'Primary navigation', home: 'home' },
  navigation: [
    { label: 'About', href: '#perfil' },
    { label: 'Stack', href: '#stack' },
    { label: 'Experience', href: '#experiencia' },
    { label: 'Projects', href: '#proyectos' },
    { label: 'Contact', href: '#contacto' },
  ],
  location: 'Ciudad Obregón, Sonora, Mexico',
  hero: {
    eyebrow: 'Full Stack · Web · APIs',
    title: 'Software with structure.',
    accent: 'Experiences that work.',
    intro: 'I build web applications, APIs, and integrations with a clear architecture designed to evolve without sacrificing stability.',
    experienceAction: 'View experience',
    contactAction: "Let's talk",
    frontend: 'Frontend',
    backend: 'Backend',
  },
  about: {
    eyebrow: '01 · About',
    title: 'I think about the whole system, not just the screen.',
    lead: 'I am Daniel, a Full Stack Developer with professional experience since 2023 building and maintaining end-to-end web products.',
    body: 'I have worked on reusable interfaces, REST APIs, relational queries, asynchronous processes, and external integrations. I want every technical decision to make software clearer to operate and easier to change.',
    factsLabel: 'Professional facts',
    facts: [
      { term: 'Experience', detail: 'Since 2023' },
      { term: 'Perspective', detail: 'Full Stack' },
      { term: 'Language', detail: 'Advanced English' },
    ],
    strengths: [
      { title: 'Architecture that evolves', description: 'Modular design, Ports and Adapters, and separation of concerns to reduce coupling.' },
      { title: 'Diagnostics with context', description: 'Tracing, centralized error handling, and incident response focused on recurring causes.' },
      { title: 'Building as a team', description: 'Code review, technical coordination, and team support during architecture migrations.' },
    ],
  },
  stack: {
    eyebrow: '02 · Stack',
    title: 'Technologies connected with intent.',
    description: 'Tools used in product development, grouped by the role they play within the system.',
    groups: [
      { title: 'Frontend', description: 'Web interfaces, components, and responsive experiences.' },
      { title: 'Backend', description: 'Services, APIs, and maintainable business logic.' },
      { title: 'Data & integrations', description: 'Persistence, authentication, and platform connections.' },
    ],
    practicesLabel: 'Engineering practices',
    practices: ['Ports & Adapters', 'Backend for Frontend', 'REST APIs', 'Async processes', 'Code review'],
  },
  experience: {
    eyebrow: '03 · Experience',
    title: 'Work applied to real challenges.',
    description: 'A career combining product development, architecture evolution, and support for systems in production.',
    technologiesLabel: 'Technologies used',
    items: [
      {
        company: 'Media Aérea', role: 'Full Stack Developer', period: 'May 2025 — December 2026',
        summary: 'Architecture, migrations, and observability for evolving web applications.',
        highlights: [
          'Implemented request tracing and centralized exception handling in Django to improve incident diagnostics.',
          'Reorganized services through modular design and Ports and Adapters to reduce coupling with external dependencies.',
          'Contributed to Angular and NestJS migrations while coordinating technical work and reviewing team code.',
        ],
        technologies: ['Django', 'Angular', 'NestJS', 'Ports & Adapters'],
      },
      {
        company: 'Be Analítica', role: 'Full Stack Developer', period: 'August 2023 — May 2025',
        summary: 'Web products, APIs, and asynchronous processes built for operation and growth.',
        highlights: [
          'Designed reusable REST endpoints with filters and query parameters while maintaining a consistent interface.',
          'Optimized PostgreSQL queries with TypeORM to retrieve information from multiple sources and support growing data volumes.',
          'Built a virtual queue with NestJS and BullMQ to regulate checkout access during high-demand periods.',
        ],
        technologies: ['Angular', 'NestJS', 'PostgreSQL', 'BullMQ'],
      },
      {
        company: 'Emcorsoft', role: 'Software Development Intern', period: 'October 2024 — February 2025',
        summary: 'Application maintenance and external service integrations.',
        highlights: [
          'Diagnosed and resolved incidents in production applications while addressing recurring causes.',
          'Implemented Google authentication through OAuth 2.0.',
          'Integrated Microsoft Azure calendars with conflict and connection error handling.',
        ],
        technologies: ['OAuth 2.0', 'Microsoft Azure', 'APIs', 'Production support'],
      },
    ],
  },
  projects: {
    eyebrow: '04 · Projects', title: 'Work deserves context, not filler.',
    description: 'This section is ready to document the problem, solution, and technical contribution of every project you choose to publish.',
    status: 'Curation in progress', emptyTitle: 'Case studies are coming later.',
    emptyBody: 'I prefer to publish projects with a clearly defined scope and contribution. The structure already supports images, technologies, links, and a complete explanation for each case.',
    challenge: 'Challenge', contribution: 'Contribution', technologiesLabel: 'Project technologies', code: 'Code', website: 'Website',
  },
  contact: {
    eyebrow: '05 · Contact', title: "Let's talk about what you want to build.",
    description: 'If you need Full Stack collaboration for a web application, an API, or the evolution of an existing system, send me a message with some context.',
    githubLabel: "Daniel's GitHub profile", githubDescription: 'Code and repositories',
    linkedinLabel: "Daniel's LinkedIn profile", linkedinDescription: 'Experience and contact', locationLabel: 'Location',
  },
  footer: 'Designed and developed with React + TypeScript.',
}

export const translations: Record<Language, PortfolioCopy> = { es, en }
