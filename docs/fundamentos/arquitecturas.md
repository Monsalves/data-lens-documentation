# Arquitecturas e ingeniería de datos

Una arquitectura conecta fuentes con consumidores, mediante procesos que preservan significado, trazabilidad y controles.

## Flujo de datos

Fuente → ingesta → almacenamiento → transformación → consumo. Registrar qué datos atraviesan cada frontera.

## ETL / ELT

ETL transforma antes de cargar; ELT carga primero y transforma en el destino.

**Ejemplo:** Glue o SQL sobre Redshift.

## Batch, streaming y CDC

Batch agrupa ejecuciones; streaming procesa eventos continuamente; CDC captura cambios de una fuente.

**Ejemplo:** Glue, Kinesis, AWS DMS.

## Warehouse

Organiza datos para consulta analítica con estructuras y calidad gestionadas.

**Ejemplo:** Redshift.

## Lake y lakehouse

El lake conserva múltiples formatos; el lakehouse añade capacidades de gestión transaccional y consulta sobre almacenamiento de objetos.

**Ejemplo:** S3, Apache Iceberg, Athena.

## Mesh y fabric

Mesh distribuye responsabilidad por dominios; fabric busca integrar acceso y metadatos a través de sistemas. No son productos únicos.

## Catálogo y linaje

El catálogo permite encontrar activos y comprender su significado; el linaje registra origen y transformaciones.

**Idea clave:** Dibuja los flujos y sus dependencias antes de evaluar controles.

## Fuentes

- [AWS: arquitectura de datos](https://aws.amazon.com/big-data/datalakes-and-analytics/)
- [AWS Glue](https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html)
- [Apache Iceberg](https://iceberg.apache.org/)

[Capítulo completo con tablas, diagramas y navegación en el portal](https://monsalves.github.io/data-lens-documentation/vertical/arquitecturas/)

[Volver a la sección](README.md)
