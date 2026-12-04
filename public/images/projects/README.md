# Imágenes de proyectos

Crea una carpeta por proyecto usando el mismo `slug` definido en `src/data/projects.ts`:

```text
public/images/projects/
└── nombre-del-proyecto/
    ├── cover.webp
    └── detail-01.webp
```

Recomendaciones:

- Portada horizontal, idealmente 1600 × 1000 px.
- Formato WebP o AVIF para reducir el peso.
- Evitar capturas con datos personales, credenciales o información confidencial.
- Describir la imagen con precisión en la propiedad `alt`.
- Referenciarla como `/images/projects/nombre-del-proyecto/cover.webp`.
