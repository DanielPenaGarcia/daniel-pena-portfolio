# Portfolio de Daniel Peña García

Portfolio profesional desarrollado con React, TypeScript y Vite. El contenido parte de la experiencia documentada en el currículum y sigue los criterios definidos en [`docs/criteria.md`](docs/criteria.md).

## Desarrollo local

```bash
pnpm install
pnpm dev
```

## Validación y compilación

```bash
pnpm typecheck
pnpm build
```

## Añadir proyectos

1. Agrega el contenido tipado en `src/data/projects.ts`.
2. Guarda las imágenes en `public/images/projects/<slug>/` siguiendo la guía de esa carpeta.
3. Incluye contexto del reto, contribución, tecnologías y enlaces verificables.

## Stack del sitio

- React + TypeScript
- Vite
- Font Awesome para iconografía de interfaz
- Simple Icons para SVG de tecnologías
- Selector de idioma español/inglés con preferencia persistente

El sitio se publica gratuitamente con GitHub Pages mediante el workflow de GitHub Actions incluido en el repositorio.
