# SEG-08 · Protección contra malware en fuentes

**Pilar:** Seguridad

Identificar controles de protección sobre fuentes documentales.

## Buena práctica
Prevenir incorporación de archivos maliciosos y establecer respuesta.

## Alcance y método
Buckets y prefijos S3 de origen vinculados.

Consultar planes existentes de GuardDuty Malware Protection for S3 y su ámbito cuando hay permisos y soporte. No habilitar planes ni iniciar análisis.

## Evidencia
Estado y alcance de protección y planes por fuente.

## Indicadores
- Planes asociados, estado y prefijos
- Cobertura configurada y etiquetado de resultados cuando se expone
- Disponibilidad y límites de consulta

## Interpretación
Revisar cobertura efectiva y no solo presencia de un detector.

## Ejemplo ilustrativo
Un plan activo cubre un prefijo de origen, pero no demuestra que todos los documentos estén analizados o libres de malware.

**Acción posible:** Confirmar mecanismos de protección y respuesta ante objetos maliciosos, incluidos controles externos.

## Limitaciones
No certifica que cada documento esté libre de malware.

[Documentación oficial de AWS](https://docs.aws.amazon.com/guardduty/latest/ug/malware-protection-s3.html)
[Colector en Data Lens v1](https://github.com/Monsalves/data-lens-v1/blob/main/backend/evaluation/report/security.py)

[Ficha en el portal](https://monsalves.github.io/data-lens-documentation/vertical/medicion/seg-08/) · [Catálogo](README.md)
