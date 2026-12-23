# Caso práctico de aplicación

Ejemplo ficticio: un asistente de soporte consulta documentos de S3 mediante una Knowledge Base de Bedrock y un índice vectorial.

## Contexto

Los manuales se actualizan semanalmente y solo los equipos autorizados deben consultarlos.

## Inventario

Identificar bucket, fuente, KB, índice y roles relacionados; registrar regiones y dependencia.

## Hallazgo ilustrativo

Se observan documentos modificados después de la última ingesta completa. No asumir que todos son recuperables ni que el dato fue indexado.

## Interpretación

Existe riesgo de recuperar contenido antiguo; revisar cobertura y trabajos de sincronización con evidencia.

## Acción posible

Acordar objetivo de vigencia, programar sincronización y alertas, y comprobar la incorporación efectiva de cambios.

## Cierre

Conservar evidencia antes/después y verificar resultados frente al objetivo. Este caso no corresponde a una ejecución real.

**Idea clave:** El valor está en convertir un hallazgo en una acción verificable.

## Fuentes

- [Bedrock: sincronización](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html)
- [Caso metodológico histórico](https://github.com/Monsalves/data-lens/blob/main/casos/S02_Caso_de_uso/Caso_S02_Recorrido_Metodologico.md)

[Capítulo completo con tablas, diagramas y navegación en el portal](https://monsalves.github.io/data-lens-documentation/vertical/caso/)

[Volver a la sección](README.md)
