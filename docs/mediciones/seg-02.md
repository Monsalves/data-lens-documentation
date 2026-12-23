# SEG-02 · Cifrado en tránsito

**Pilar:** Seguridad

Revisar protección de información durante transferencias.

## Buena práctica
Exigir transporte seguro mediante controles aplicables.

## Alcance y método
Principalmente política de buckets S3 de origen; protecciones nativas documentadas de otros servicios como contexto.

Analizar declaraciones Deny con aws:SecureTransport=false, alcance, acciones, principales y excepciones; identificar requisitos TLS adicionales cuando existan. No probar tráfico.

## Evidencia
Políticas y configuración de transporte en rutas observadas.

## Indicadores
- Restricción explícita de transporte seguro
- Cobertura de política y excepciones
- Restricciones de versión TLS observadas

## Interpretación
Revisar restricciones explícitas de transporte en políticas S3; otros servicios aportan contexto documentado.

## Ejemplo ilustrativo
No se observa una denegación explícita de HTTP en la política S3. No implica que se hayan realizado transferencias sin cifrar.

**Acción posible:** Verificar controles complementarios y evaluar una política que exija HTTPS sin romper integraciones.

## Limitaciones
Una ruta privada no implica necesariamente cifrado.

[Documentación oficial de AWS](https://docs.aws.amazon.com/config/latest/developerguide/s3-bucket-ssl-requests-only.html)
[Colector en Data Lens v1](https://github.com/Monsalves/data-lens-v1/blob/main/backend/evaluation/report/security.py)

[Ficha en el portal](https://monsalves.github.io/data-lens-documentation/vertical/medicion/seg-02/) · [Catálogo](README.md)
