# CUM-02 · Residencia y localización

**Pilar:** Cumplimiento y privacidad

Contrastar ubicación y rutas observables con restricciones aplicables.

## Buena práctica
Conocer y controlar ubicación y movimiento de los datos.

## Alcance y método
Ubicaciones de recursos de datos, replicación, respaldos, registros y procesamiento de la KB según evidencia.

Resolver regiones mediante configuración y referencias; registrar destinos configurados y potenciales por separado de ubicaciones verificadas. No evaluar modelo generativo del agente fuera de la capa de datos.

## Evidencia
Regiones de activos, copias, registros y rutas de procesamiento.

## Indicadores
- Regiones y países por rol de recurso
- Destinos de replicación, backup y logs
- Perfiles de procesamiento y regiones potenciales cuando se resuelven

## Interpretación
Revisar jurisdicciones permitidas y dependencias, cuando se conocen.

## Ejemplo ilustrativo
Fuente en Brasil con regla de copia hacia EE. UU.: destino configurado, no prueba de transferencia ni de incumplimiento.

**Acción posible:** Contrastar cada ruta con jurisdicciones permitidas y validar copias efectivas mediante evidencia adicional.

## Limitaciones
La región de una KB no acredita residencia integral.

[Documentación oficial de AWS](https://docs.aws.amazon.com/wellarchitected/latest/digital-sovereignty-lens/digital-sovereignty-lens.html)
[Colector en Data Lens v1](https://github.com/Monsalves/data-lens-v1/blob/main/backend/evaluation/report/compliance.py)

[Ficha en el portal](https://monsalves.github.io/data-lens-documentation/vertical/medicion/cum-02/) · [Catálogo](README.md)
