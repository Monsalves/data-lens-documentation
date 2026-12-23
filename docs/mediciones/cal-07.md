# CAL-07 · Fiabilidad de ingestas

**Pilar:** Calidad

Identificar problemas de ejecución de ingestas.

## Buena práctica
Supervisar la confiabilidad de procesos e investigar errores recurrentes.

## Alcance y método
Historial por KB y fuente dentro de la ventana de observación.

Distinguir trabajos COMPLETE, FAILED, detenidos y activos. Utilizar estadísticas documentales comparables y conservar los errores reportados.

## Evidencia
Historial de trabajos y errores documentales.

## Indicadores
- COMPLETE / (COMPLETE + FAILED)
- Fallos documentales / documentos escaneados en ejecuciones comparables
- Número de trabajos por estado y motivos disponibles

## Interpretación
Separar trabajos fallidos, detenidos y errores de documentos en la ventana observada.

## Ejemplo ilustrativo
Cuatro COMPLETE y un FAILED: 80% de ejecuciones completas; dos de las completas podrían tener errores documentales. No son conteos de documentos únicos.

**Acción posible:** Investigar motivos de fallo y revisar monitoreo, reintentos y cobertura actual.

## Limitaciones
No identifica necesariamente la causa raíz.

[Documentación oficial de AWS](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_ListIngestionJobs.html)
[Colector en Data Lens v1](https://github.com/Monsalves/data-lens-v1/blob/main/backend/evaluation/report/quality.py)

[Ficha en el portal](https://monsalves.github.io/data-lens-documentation/vertical/medicion/cal-07/) · [Catálogo](README.md)
