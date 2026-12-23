# SEG-07 · Auditoría de actividades

**Pilar:** Seguridad

Conocer si existen registros de actividades relevantes.

## Buena práctica
Registrar actividades relevantes y conservar evidencia utilizable.

## Alcance y método
Auditoría pertinente de origen, KB y almacenamiento vectorial.

Examinar trails y selectores, clases de eventos, cobertura configurada por recurso y estado de entrega. No leer eventos individuales.

## Evidencia
Configuración de auditoría, clases de eventos, selectores y destinos.

## Indicadores
- Cobertura declarada de eventos de administración y datos
- Trail activo y entrega/error observado
- Destinos e integridad de archivos cuando se exponen

## Interpretación
Distinguir eventos de administración y datos, y revisar cobertura.

## Ejemplo ilustrativo
Un trail activo con eventos de administración puede no incluir lecturas de objetos; una configuración de auditoría no demuestra cada acceso registrado.

**Acción posible:** Contrastar eventos críticos y requisitos de retención; verificar entrega y selectores.

## Limitaciones
Un trail activo no registra necesariamente todas las operaciones.

[Documentación oficial de AWS](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html)
[Colector en Data Lens v1](https://github.com/Monsalves/data-lens-v1/blob/main/backend/evaluation/report/security.py)

[Ficha en el portal](https://monsalves.github.io/data-lens-documentation/vertical/medicion/seg-07/) · [Catálogo](README.md)
