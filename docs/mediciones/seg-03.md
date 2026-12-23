# SEG-03 · Exposición y acceso a datos

**Pilar:** Seguridad

Identificar exposición y acceso a recursos de datos.

## Buena práctica
Reducir exposición innecesaria y restringir acceso al ámbito autorizado.

## Alcance y método
Buckets S3, S3 Vectors, OpenSearch Serverless y KB cuando admiten políticas de recursos.

Contrastar bloqueo público, estado de política, ACL, red y políticas de datos según servicio; distinguir principales y ámbitos. No realizar pruebas activas de acceso.

## Evidencia
Políticas, bloqueo público, configuración de red y principales.

## Indicadores
- Protección pública nativa o configurada
- Exposición de red y autorización declarada
- Principales, cuentas, acciones y restricciones

## Interpretación
Interpretar combinación de controles, no una política aislada.

## Ejemplo ilustrativo
Una colección OpenSearch tiene endpoint público y acceso de datos restringido: no equivale a acceso anónimo.

**Acción posible:** Confirmar justificación de exposición y accesos adicionales; evaluar perímetros y políticas.

## Limitaciones
No reconstruye automáticamente todos los caminos de acceso posibles.

[Documentación oficial de AWS](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html)
[Colector en Data Lens v1](https://github.com/Monsalves/data-lens-v1/blob/main/backend/evaluation/report/security.py)

[Ficha en el portal](https://monsalves.github.io/data-lens-documentation/vertical/medicion/seg-03/) · [Catálogo](README.md)
