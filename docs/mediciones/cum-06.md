# CUM-06 · Retención y ciclo de vida

**Pilar:** Cumplimiento y privacidad

Revisar políticas de conservación y eliminación de datos.

## Buena práctica
Gestionar retención y eliminación durante todo el ciclo de vida.

## Alcance y método
Origen S3, fuente/KB, copias y registros asociados.

Observar reglas de lifecycle, versionado, Object Lock, política de eliminación de fuente, retención de respaldos y logs según permisos. Separar transición, expiración y eliminación.

## Evidencia
Ciclo de vida, versiones y política de eliminación de fuentes.

## Indicadores
- Reglas, filtros y plazos por capa
- Versionado y protección configurada
- Política DELETE/RETAIN y retención de copias y registros

## Interpretación
Contrastar plazos exigidos y excepciones, incluido el tratamiento al eliminar una fuente.

## Ejemplo ilustrativo
Objetos expiran a 365 días, versiones anteriores sin expiración observada y fuente con RETAIN: revisar posibles diferencias de conservación; no afirmar borrado efectivo.

**Acción posible:** Definir plazos por finalidad y verificar tratamiento de versiones, datos derivados, copias y logs.

## Limitaciones
No demuestra eliminación de todas las copias ni cumplimiento legal.

[Documentación oficial de AWS](https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html)
[Colector en Data Lens v1](https://github.com/Monsalves/data-lens-v1/blob/main/backend/evaluation/report/compliance.py)

[Ficha en el portal](https://monsalves.github.io/data-lens-documentation/vertical/medicion/cum-06/) · [Catálogo](README.md)
