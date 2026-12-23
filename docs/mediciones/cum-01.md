# CUM-01 · Clasificación y sensibilidad

**Pilar:** Cumplimiento y privacidad

Identificar señales de clasificación y cobertura de descubrimiento.

## Buena práctica
Identificar sensibilidad y aplicar controles proporcionales.

## Alcance y método
Recursos etiquetables y fuente S3; hallazgos y perfil de bucket de Macie cuando están disponibles.

Detectar claves indicativas de sensibilidad; complementar con hallazgos existentes de Macie y perfil nativo del bucket. No iniciar clasificación ni recuperar valores sensibles.

## Evidencia
Etiquetas, clasificación declarada y hallazgos disponibles.

## Indicadores
- Clasificación declarada por recurso
- Hallazgos de sensibilidad disponibles y alcance
- Cobertura de descubrimiento del bucket cuando se expone, no del origen individual

## Interpretación
Separar declaración, descubrimiento y cobertura observada.

## Ejemplo ilustrativo
Bucket etiquetado Confidential sin hallazgos Macie accesibles: clasificación declarada, no ausencia de información sensible.

**Acción posible:** Validar clasificación con responsables y revisar cobertura de descubrimiento según el riesgo.

## Limitaciones
No sustituye una clasificación completa ni revisión legal.

[Documentación oficial de AWS](https://docs.aws.amazon.com/macie/latest/user/findings-sensitive-data.html)
[Colector en Data Lens v1](https://github.com/Monsalves/data-lens-v1/blob/main/backend/evaluation/report/compliance.py)

[Ficha en el portal](https://monsalves.github.io/data-lens-documentation/vertical/medicion/cum-01/) · [Catálogo](README.md)
