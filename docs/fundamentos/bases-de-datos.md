# Bases de datos y almacenamiento

El modelo de datos y los patrones de acceso determinan qué motor conviene. Un motor es el software que administra los datos; un servicio administrado proporciona su operación en la nube.

## Relacionales

Tablas relacionadas mediante claves y restricciones. Adecuadas cuando importa la integridad de las operaciones.

**Ejemplo:** PostgreSQL, MySQL, MariaDB, Oracle, SQL Server; AWS RDS y Aurora (compatibilidad MySQL/PostgreSQL).

## Documentales

Documentos con campos anidados y esquema flexible; conviene diseñar según consultas y actualizaciones.

**Ejemplo:** MongoDB, Couchbase; Amazon DocumentDB compatible con determinadas API de MongoDB, no equivalente a MongoDB.

## Clave-valor

Acceso por clave, normalmente optimizado para operaciones simples. Consultas fuera del patrón previsto pueden requerir índices.

**Ejemplo:** Redis, Valkey; DynamoDB (también documental), ElastiCache.

## Grafos

Nodos y relaciones permiten recorrer conexiones sin reconstruirlas mediante múltiples joins.

**Ejemplo:** Neo4j, Amazon Neptune; fraude y relaciones entre entidades.

## Columnares

Agrupan valores por columna para leer y comprimir atributos selectivos en analítica. No confundir con familias de columnas de Cassandra.

**Ejemplo:** ClickHouse, Amazon Redshift; Cassandra es un almacén de columnas anchas.

## Vectoriales

Buscan elementos por similitud en representaciones numéricas; evaluar recall, latencia, filtros y costos.

**Ejemplo:** pgvector, OpenSearch, S3 Vectors, Qdrant.

## Series temporales

Optimización para registros asociados a tiempo, ventanas y retención.

**Ejemplo:** InfluxDB, TimescaleDB; Amazon Timestream for InfluxDB.

## Objetos, archivos y bloques

Objetos mediante claves y metadatos; archivos mediante rutas; bloques como unidades para sistemas de archivos o motores.

**Ejemplo:** S3, EFS, EBS.

**Idea clave:** No hay un mejor motor universal. Compara transacciones, consultas, volumen, consistencia, operación y costos.

## Fuentes

- [AWS: bases de datos por propósito](https://aws.amazon.com/products/databases/)
- [PostgreSQL: documentación](https://www.postgresql.org/docs/)
- [Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html)

[Capítulo completo con tablas, diagramas y navegación en el portal](https://monsalves.github.io/data-lens-documentation/vertical/bases-de-datos/)

[Volver a la sección](README.md)
