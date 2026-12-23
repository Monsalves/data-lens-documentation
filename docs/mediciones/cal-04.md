# CAL-04 · Cobertura e indexación

**Pilar:** Calidad

Conocer qué parte de la población elegible se ha indexado.

## Buena práctica
Comprobar la incorporación operativa del corpus y documentar su cobertura.

## Alcance y método
KB y fuente S3, sin duplicar una fuente compartida por distintos agentes.

Cruzar inventario de documentos elegibles con estados reportados por Bedrock, mediante URI S3 completa y fuente. Separar ausencia de evidencia de estados fallidos.

## Evidencia
Estados y denominadores documentales.

## Indicadores
- Documentos con estado verificado / elegibles
- INDEXED / documentos con estado verificado
- INDEXED / elegibles como cobertura mínima confirmada con universo resuelto

## Interpretación
Distinguir cobertura completa, parcial y desconocida.

## Ejemplo ilustrativo
100 elegibles, 80 verificados e INDEXED: 100% de verificados y 80% mínimo confirmado del universo. Los 20 restantes son desconocidos, no fallidos.

**Acción posible:** Investigar estados fallidos o parciales y resolver documentos sin evidencia.

## Limitaciones
No evalúa relevancia semántica de recuperación.

[Documentación oficial de AWS](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent_ListKnowledgeBaseDocuments.html)
[Colector en Data Lens v1](https://github.com/Monsalves/data-lens-v1/blob/main/backend/evaluation/report/quality.py)

[Ficha en el portal](https://monsalves.github.io/data-lens-documentation/vertical/medicion/cal-04/) · [Catálogo](README.md)
