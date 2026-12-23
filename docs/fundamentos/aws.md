# Ecosistema de datos en AWS

Agrupamos servicios por necesidad; la elección depende del patrón de acceso, responsabilidad operativa y restricciones del negocio.

## Almacenamiento

S3 para objetos, EBS para bloques, EFS para archivos compartidos.

## Transacciones

RDS administra motores relacionales; Aurora ofrece variantes compatibles con MySQL y PostgreSQL.

## No relacional

DynamoDB para clave-valor/documentos; DocumentDB para documentos; Neptune para grafos.

## Búsqueda

OpenSearch y S3 Vectors según necesidad de búsqueda, filtros y operación; pgvector en motores PostgreSQL compatibles.

## Integración

Glue para integración y catálogo, DMS para migración/CDC, Kinesis para flujos.

## Analítica

Athena consulta datos en S3; Redshift es un warehouse; EMR ejecuta frameworks distribuidos.

## Gobernanza y protección

DataZone y Lake Formation ayudan a gobernar acceso y catálogo; IAM, KMS, Macie y CloudTrail cubren aspectos diferentes.

**Idea clave:** Un servicio administrado reduce tareas operativas, pero no elimina responsabilidades de configuración, datos y acceso.

## Fuentes

- [AWS: bases de datos](https://aws.amazon.com/products/databases/)
- [AWS Analytics](https://aws.amazon.com/big-data/)
- [AWS: responsabilidad compartida](https://aws.amazon.com/compliance/shared-responsibility-model/)

[Capítulo completo con tablas, diagramas y navegación en el portal](https://monsalves.github.io/data-lens-documentation/vertical/aws/)

[Volver a la sección](README.md)
