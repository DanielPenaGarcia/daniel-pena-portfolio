# Criterios para el portfolio profesional

Este documento define qué debe mostrar el portfolio y cómo decidir qué contenido incluir. La implementación debe basarse en evidencia disponible en el currículum, evitar afirmaciones no verificadas y facilitar futuras actualizaciones.

## Objetivo

Presentar a Daniel Armando Peña García como desarrollador Full Stack con experiencia en productos web, APIs, integraciones y arquitectura de software. El sitio debe permitir que una persona reclutadora o técnica entienda rápidamente su perfil, revise su trayectoria y encuentre una vía de contacto.

## Audiencia principal

- Reclutadores y responsables de contratación.
- Líderes técnicos y equipos de ingeniería.
- Clientes o colaboradores que necesiten un perfil Full Stack.

## Contenido recomendado

### 1. Presentación inicial

- Nombre y especialidad profesional.
- Propuesta de valor breve y específica.
- Ubicación y disponibilidad de contacto.
- Acciones principales: conocer experiencia y contactar.

### 2. Perfil profesional

- Resumen sustentado en la experiencia documentada.
- Forma de trabajo y áreas de interés.
- Diferenciadores: diseño modular, diagnóstico, integraciones y colaboración técnica.

### 3. Tecnologías y capacidades

- Agrupar herramientas por responsabilidad: frontend, backend, datos, integraciones y prácticas de ingeniería.
- Usar nombres y marcas visuales reconocibles.
- Evitar barras de porcentaje o niveles arbitrarios sin evidencia.

### 4. Experiencia

- Empresa, rol y periodo.
- Logros y responsabilidades concretas, escritos con verbos de acción.
- Priorizar resultados técnicos verificables sobre descripciones genéricas.

### 5. Proyectos

- Incluir únicamente proyectos confirmados por el propietario.
- Para cada proyecto: título, problema, solución, contribución personal, tecnologías, imagen, enlaces y aprendizajes o resultados verificables.
- Mientras no existan proyectos definidos, mostrar un estado vacío intencional; no inventar demostraciones ni casos de estudio.
- Reservar una ubicación estable para imágenes: `public/images/projects/<slug>/`.

### 6. Contacto

- Correo, GitHub y LinkedIn.
- Llamado a la acción directo y accesible.
- No publicar teléfono, dirección exacta ni otros datos sensibles sin autorización explícita.

## Criterios de diseño

- Identidad visual oscura con rojo como color protagonista, buen contraste y jerarquía clara.
- Diseño responsivo desde móvil hasta escritorio.
- Tipografía legible, cuerpo de al menos 16 px y controles con estados de foco visibles.
- Animación moderada y desactivable mediante `prefers-reduced-motion`.
- Iconos Font Awesome para acciones e interfaz.
- Logotipos de tecnologías mediante SVG de marca, no emojis ni sustitutos genéricos.
- Imágenes optimizadas con texto alternativo descriptivo cuando se incorporen proyectos.

## Criterios técnicos

- React con TypeScript y componentes enfocados en una sola responsabilidad.
- Contenido centralizado en datos tipados para que se pueda actualizar sin reescribir la interfaz.
- HTML semántico, navegación por teclado y etiquetas accesibles.
- Metadatos básicos para buscadores y redes sociales.
- Compilación reproducible y validación antes de publicar.

## Orden narrativo

1. Inicio: quién es y qué aporta.
2. Perfil: cómo trabaja y en qué se especializa.
3. Stack: con qué construye.
4. Experiencia: dónde lo ha aplicado.
5. Proyectos: evidencia seleccionada cuando esté disponible.
6. Contacto: siguiente paso claro.

## Fuente y límites del contenido

La fuente inicial es `../data/cv-data.json` del repositorio de currículum. Si dos versiones del CV difieren, se priorizan los hechos coincidentes y la versión general Python/Django. No se publican estadísticas, testimonios, proyectos, certificaciones ni dominios no presentes en la información proporcionada.
