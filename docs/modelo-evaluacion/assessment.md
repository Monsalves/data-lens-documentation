# Assessment de la capa de datos

Para obtener una visión integral, primero identifica qué decisiones debe tomar el negocio y después reúne evidencia sobre las dimensiones relevantes.

## Negocio

Identificar procesos críticos, consumidores y objetivos. Evidencia: mapa de procesos y requisitos.

**Ejemplo:** ¿Qué decisiones dependen de estos datos y qué impacto tendría su indisponibilidad?

## Inventario y arquitectura

Conocer fuentes, motores, volúmenes, flujos y dependencias. Evidencia: inventario, diagramas y configuraciones.

**Ejemplo:** ¿Qué datos se almacenan, dónde y qué sistemas los consumen?

## Responsabilidad y calidad

Conocer responsables y reglas de calidad. Evidencia: catálogo, controles, muestras autorizadas y métricas.

**Ejemplo:** ¿Quién resuelve incidentes de calidad y cómo detecta datos desactualizados?

## Seguridad y privacidad

Identificar exposición, accesos y datos sensibles. Evidencia: políticas, claves y registros.

**Ejemplo:** ¿Quién puede leer, modificar o exportar información?

## Soberanía y cumplimiento

Contrastar ubicaciones y flujos con las restricciones acordadas. Evidencia: requisitos y configuraciones de réplicas y procesamiento.

**Ejemplo:** ¿Se permiten transferencias internacionales y cómo se verifican?

## Continuidad

Revisar RPO/RTO, backups, failover y pruebas de restauración.

**Ejemplo:** ¿Cuánto tiempo puede detenerse el servicio y cuándo se probó la recuperación?

## Rendimiento

Identificar patrones de acceso, latencia, picos y límites. Evidencia: métricas y perfiles de carga.

**Ejemplo:** ¿Qué carga domina y dónde se observan cuellos de botella?

## Costos

Relacionar consumo con valor: capacidad, almacenamiento, transferencia y consultas.

**Ejemplo:** ¿Qué componentes concentran el costo y qué capacidad está ociosa?

## Interpretación

Acordar criterios, documentar alcance y fecha; distinguir hechos, inferencias y ausencia de evidencia. Priorizar por impacto y probabilidad.

**Idea clave:** No conviertas un checklist en una sentencia: cada conclusión debe vincularse con una necesidad y una evidencia.

## Fuentes

- [Marco de trabajo original F0–F3](https://github.com/Monsalves/data-lens/blob/main/metodologia/Marco_Trabajo_Datos_v1_4.md)
- [AWS Well-Architected](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html)

[Capítulo completo con tablas, diagramas y navegación en el portal](https://monsalves.github.io/data-lens-documentation/vertical/assessment/)

[Volver a la sección](README.md)
