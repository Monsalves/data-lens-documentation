# Data Lens · Documentación

Base de conocimiento técnica y consultiva de Data Lens. Reúne fundamentos de datos, el modelo de evaluación y el funcionamiento de Data Lens v1 para soluciones RAG en AWS.

**[Abrir el portal de documentación](https://monsalves.github.io/data-lens-documentation/)** · **[Descargar PDF consolidado](https://monsalves.github.io/data-lens-documentation/descargas/Data_Lens_Documentacion.pdf)**

## Leer desde GitHub

| Sección | Contenido |
| --- | --- |
| [Fundamentos de datos](docs/fundamentos/README.md) | Conceptos, tecnologías, arquitectura, gobernanza y soberanía. |
| [Modelo de evaluación](docs/modelo-evaluacion/README.md) | Assessment, diseño, criterios y evidencias. |
| [Data Lens](docs/data-lens/README.md) | Propósito, alcance, arquitectura y aplicación del producto. |
| [Catálogo de mediciones](docs/mediciones/README.md) | 18 fichas agrupadas en cinco pilares. |

Las páginas Markdown son una versión de consulta derivada de las mismas fuentes; el portal conserva además las explicaciones ampliadas, las tablas interactivas, los diagramas y el PDF.

El código del producto, su instalación y despliegue están en el [repositorio oficial Data Lens v1](https://github.com/Monsalves/data-lens-v1). Este repositorio no incluye el ejecutable del prototipo, su infraestructura ni la planificación del proyecto.

## Desarrollo de la documentación

Requisitos: Node.js 24, npm, Python 3, curl y Chrome/Chromium para generar el PDF.

```bash
git clone https://github.com/Monsalves/data-lens-documentation.git
cd data-lens-documentation
npm ci
npm run dev
```

Abre http://127.0.0.1:4321/data-lens-documentation/.

```bash
npm test
npm run check
npm run build
npm run docs:markdown
```

El build genera el portal y el PDF en `dist/`; los iconos oficiales de AWS se obtienen durante la preparación (si no están disponibles se conservan etiquetas accesibles). La publicación utiliza GitHub Pages a través de GitHub Actions.

## Estructura

- `docs/`: edición Markdown de consulta, generada desde las fuentes.
- `src/`: contenido del portal, componentes y estilos.
- `public/`: figuras e imágenes necesarias para la documentación.
- `scripts/`: generación de Markdown y PDF, validación de enlaces y pruebas.
- `.github/workflows/pages.yml`: compilación, pruebas y publicación.

No se copió el historial del repositorio anterior. Las referencias a documentos de diseño o investigación se mantienen únicamente como fuentes técnicas.

