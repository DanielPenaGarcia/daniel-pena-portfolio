import {
  siAngular,
  siCss,
  siDjango,
  siFirebase,
  siGo,
  siHtml5,
  siMongodb,
  siMysql,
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
  id: 'frontend' | 'backend' | 'data'
  technologies: Technology[]
}

export const technologyGroups: TechnologyGroup[] = [
  {
    id: 'frontend',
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
    id: 'backend',
    technologies: [
      { name: 'Python', icon: siPython },
      { name: 'Django', icon: siDjango },
      { name: 'Node.js', icon: siNodedotjs },
      { name: 'NestJS', icon: siNestjs },
      { name: 'Go', icon: siGo },
    ],
  },
  {
    id: 'data',
    technologies: [
      { name: 'PostgreSQL', icon: siPostgresql },
      { name: 'MySQL', icon: siMysql },
      { name: 'MongoDB', icon: siMongodb },
      { name: 'Firebase', icon: siFirebase },
    ],
  },
]
