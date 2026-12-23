# Data Lens v1: propósito, alcance y arquitectura

Data Lens permite levantar evidencia técnica de la capa de datos de soluciones RAG en AWS, interpretarla mediante mediciones y orientar acciones de mejora.

## Problema

La configuración de fuentes, índices, permisos y registros está distribuida en servicios; revisarla manualmente requiere reunir e interpretar evidencia.

## Qué evalúa

Controles técnicos observables de responsabilidad, visibilidad, calidad, seguridad, cumplimiento y privacidad dentro del alcance implementado.

## Qué no evalúa

No certifica cumplimiento legal, calidad semántica del contenido, eficacia del modelo ni gobernanza organizacional completa.

## Funcionamiento

El usuario se autentica; el servicio consulta recursos con permisos de lectura autorizados y genera un diagnóstico. Las recomendaciones son opcionales.

## Valor consultivo

Consolida evidencia repetible y orienta la investigación humana. No sustituye entrevistas ni decisiones de negocio.

**Idea clave:** El diagnóstico es una fotografía técnica del alcance observado, no una garantía universal.

## Fuentes

- [Repositorio oficial Data Lens v1 (entrega empresarial)](https://github.com/Monsalves/data-lens-v1)
- [Arquitectura de Data Lens v1](https://github.com/Monsalves/data-lens-v1/blob/main/docs/ARQUITECTURA.md)
- [Investigación de mediciones](https://github.com/Monsalves/data-lens/blob/main/investigacion/aws-knowledge-skills/README.md)

[Capítulo completo con tablas, diagramas y navegación en el portal](https://monsalves.github.io/data-lens-documentation/vertical/data-lens/)

[Volver a la sección](README.md)
