# CAL-08 · Salud operativa del índice vectorial

**Pilar:** Calidad

Revisar condiciones operativas del almacén vectorial.

## Buena práctica
Observar la salud del almacén y verificar consistencia de configuración.

## Alcance y método
Índice, colección o KB administrada según la tecnología observada.

S3 Vectors: configuración y presencia acotada sin datos ni metadatos de vectores. OpenSearch Serverless: configuración y métricas disponibles por índice o colección. Managed KB: señales operativas indirectas, no inspección del índice interno.

## Evidencia
Configuración y métricas disponibles según motor.

## Indicadores
- Configuración y compatibilidad de dimensión/tipo cuando son comparables
- Presencia de registros cuando se puede comprobar
- Series operativas disponibles con ámbito y periodo

## Interpretación
Interpretar señales de salud, cobertura e intervalo según tecnología.

## Ejemplo ilustrativo
Una KB reporta documentos indexados y el índice exclusivo parece vacío con evidencia concluyente: investigar la inconsistencia y posible retraso; no comparar un PDF con un vector.

**Acción posible:** Verificar relación KB–índice, configuración y señales operativas según el servicio.

## Limitaciones
No todos los motores exponen las mismas métricas.

[Documentación oficial de AWS](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors.html)
[Colector en Data Lens v1](https://github.com/Monsalves/data-lens-v1/blob/main/backend/evaluation/report/quality.py)

[Ficha en el portal](https://monsalves.github.io/data-lens-documentation/vertical/medicion/cal-08/) · [Catálogo](README.md)
