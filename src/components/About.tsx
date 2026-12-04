import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCodeBranch, faMagnifyingGlassChart, faPeopleGroup } from '@fortawesome/free-solid-svg-icons'
import { SectionHeading } from './SectionHeading'

const strengths = [
  {
    icon: faCodeBranch,
    title: 'Arquitectura que evoluciona',
    description: 'Diseño modular, Ports and Adapters y separación de responsabilidades para reducir acoplamiento.',
  },
  {
    icon: faMagnifyingGlassChart,
    title: 'Diagnóstico con contexto',
    description: 'Trazabilidad, manejo centralizado de errores y atención de incidentes con foco en causas recurrentes.',
  },
  {
    icon: faPeopleGroup,
    title: 'Construcción en equipo',
    description: 'Revisión de código, coordinación técnica y acompañamiento durante migraciones de arquitectura.',
  },
] as const

export function About() {
  return (
    <section className="content-section section-shell" id="perfil" aria-labelledby="about-title">
      <SectionHeading
        id="about-title"
        eyebrow="01 · Perfil"
        title="Pienso en el sistema completo, no solo en la pantalla."
      />

      <div className="about-layout">
        <div className="about-copy">
          <p className="about-lead">
            Soy Daniel, desarrollador Full Stack con experiencia profesional desde 2023 creando y manteniendo productos web de extremo a extremo.
          </p>
          <p>
            He trabajado en interfaces reutilizables, APIs REST, consultas relacionales, procesos asíncronos e integraciones externas. Me interesa que cada decisión técnica haga el software más claro de operar y más sencillo de cambiar.
          </p>
          <dl className="profile-facts" aria-label="Datos profesionales">
            <div><dt>Experiencia</dt><dd>Desde 2023</dd></div>
            <div><dt>Perspectiva</dt><dd>Full Stack</dd></div>
            <div><dt>Idioma</dt><dd>Inglés avanzado</dd></div>
          </dl>
        </div>

        <div className="strength-list">
          {strengths.map((strength) => (
            <article className="strength-item" key={strength.title}>
              <span className="strength-icon"><FontAwesomeIcon icon={strength.icon} /></span>
              <div>
                <h3>{strength.title}</h3>
                <p>{strength.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
