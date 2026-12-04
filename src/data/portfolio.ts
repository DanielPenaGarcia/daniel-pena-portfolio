export const profile = {
  name: 'Daniel Armando Peña García',
  shortName: 'Daniel Peña',
  role: 'Full Stack Developer',
  location: 'Ciudad Obregón, Sonora, México',
  email: 'dapgpena@gmail.com',
  github: 'https://github.com/DanielPenaGarcia',
  linkedin: 'https://www.linkedin.com/in/daniel-pena-garcia',
} as const

export interface Experience {
  company: string
  role: string
  period: string
  summary: string
  highlights: string[]
  technologies: string[]
}
