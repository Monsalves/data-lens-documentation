# CAL-02 · Frescura de los datos

**Pilar:** Calidad

Detectar posibles retrasos de actualización del conocimiento.

## Buena práctica
Mantener las fuentes y los datos derivados actualizados para su consumo.

## Alcance y método
Fuente S3 dentro de una Knowledge Base.

Comparar LastModified de documentos elegibles con el fin estimado de la última ingesta completa observada. Separar cambios durante la ingesta de cambios posteriores.

## Evidencia
Última ingesta completa, cambios candidatos y corte de evaluación.

## Indicadores
- Horas desde la última ingesta completa
- Documentos con cambios posteriores / universo elegible resuelto
- Cambios durante la ingesta e historial como contexto

## Interpretación
Contrastar cambios posteriores y antigüedad según criterio aplicable.

## Ejemplo ilustrativo
100 documentos elegibles, 20 cambiaron después de finalizar la última ingesta: 20% candidatos a sincronización. No demuestra que los 20 estén desactualizados.

**Acción posible:** Contrastar vigencia exigida por el negocio con la sincronización y verificar incorporación de cambios.

## Limitaciones
La fecha de ingesta no acredita actualización de todos los documentos.

[Documentación oficial de AWS](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html)
[Colector en Data Lens v1](https://github.com/Monsalves/data-lens-v1/blob/main/backend/evaluation/report/quality.py)

[Ficha en el portal](https://monsalves.github.io/data-lens-documentation/vertical/medicion/cal-02/) · [Catálogo](README.md)
