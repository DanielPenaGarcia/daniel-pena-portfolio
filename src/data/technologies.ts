import {
  siAngular,
  siCss,
  siDjango,
  siFirebase,
  siGo,
  siHtml5,
  siNestjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siSvelte,
  siTypescript,
  type SimpleIcon,
} from 'simple-icons'

export interface Technology {
  name: string
  icon: SimpleIcon
}

export interface TechnologyGroup {
  title: string
  description: string
  technologies: Technology[]
}

export const technologyGroups: TechnologyGroup[] = [
  {
    title: 'Frontend',
    description: 'Interfaces web, componentes y experiencias responsivas.',
    technologies: [
      { name: 'TypeScript', icon: siTypescript },
      { name: 'Angular', icon: siAngular },
      { name: 'React', icon: siReact },
      { name: 'Svelte', icon: siSvelte },
      { name: 'HTML5', icon: siHtml5 },
      { name: 'CSS', icon: siCss },
    ],
  },
  {
    title: 'Backend',
    description: 'Servicios, APIs y lógica de negocio mantenible.',
    technologies: [
      { name: 'Python', icon: siPython },
      { name: 'Django', icon: siDjango },
      { name: 'Node.js', icon: siNodedotjs },
      { name: 'NestJS', icon: siNestjs },
      { name: 'Go', icon: siGo },
    ],
  },
  {
    title: 'Datos e integraciones',
    description: 'Persistencia, autenticación y conexión con plataformas.',
    technologies: [
      { name: 'PostgreSQL', icon: siPostgresql },
      { name: 'Firebase', icon: siFirebase },
    ],
  },
]
