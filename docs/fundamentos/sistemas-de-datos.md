# Funcionamiento de los sistemas de datos

Los motores resuelven compromisos entre consistencia, velocidad, capacidad y disponibilidad. Comprender estos mecanismos ayuda a interpretar sus límites.

## ACID y transacciones

Atomicidad: todo o nada; consistencia: conserva reglas; aislamiento: controla concurrencia; durabilidad: persiste cambios confirmados.

**Ejemplo:** Transferencia bancaria: débito y crédito deben completarse juntos.

## Índices

Estructuras auxiliares reducen el trabajo de búsqueda; consumen espacio y pueden encarecer escrituras.

**Ejemplo:** Un índice B-tree sobre fecha acelera determinadas búsquedas por rango.

## Replicación

Copias en otros nodos mejoran disponibilidad o lecturas; pueden presentar retraso. No reemplazan respaldos.

## Particionamiento y sharding

Dividir datos por rango o hash reduce la carga por partición. Sharding distribuye particiones entre nodos y complica operaciones cruzadas.

## Distribución y consistencia

En una partición de red, un sistema distribuido debe decidir entre responder sin garantizar consistencia fuerte o preservar esa garantía rechazando algunas operaciones.

## Escalabilidad

Vertical: más capacidad en una máquina. Horizontal: añadir nodos; requiere coordinación y distribución de carga.

## OLTP

Muchas transacciones breves y concurrentes. Prioriza integridad y latencia.

**Ejemplo:** PostgreSQL, MySQL, Aurora.

## OLAP

Consultas complejas, agregaciones y análisis de grandes poblaciones.

**Ejemplo:** Redshift, ClickHouse.

## HTAP

Combina cargas operacionales y analíticas, normalmente aislando recursos o usando representaciones especializadas.

**Ejemplo:** TiDB: TiKV y TiFlash.

## Recuperación

RPO delimita pérdida tolerable; RTO delimita tiempo de recuperación. Los objetivos se prueban mediante restauraciones.

**Idea clave:** Una réplica no es un backup y una base distribuida no es automáticamente más rápida.

## Fuentes

- [AWS: bases de datos](https://aws.amazon.com/products/databases/)
- [TiDB: arquitectura](https://docs.pingcap.com/tidb/stable/tidb-architecture/)
- [AWS Reliability Pillar](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html)

[Capítulo completo con tablas, diagramas y navegación en el portal](https://monsalves.github.io/data-lens-documentation/vertical/sistemas-de-datos/)

[Volver a la sección](README.md)
