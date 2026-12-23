# SEG-04 · Gestión de permisos e identidades

**Pilar:** Seguridad

Contrastar permisos con la función que deben desempeñar.

## Buena práctica
Aplicar mínimo privilegio y confianza restringida.

## Alcance y método
Roles IAM vinculados a KB y componentes del caso identificados, en sus permisos relevantes.

Consultar confianza, políticas inline y administradas, versiones y límites cuando son accesibles; identificar acciones, recursos, comodines y condiciones. Considerar roles compartidos.

## Evidencia
Roles, confianza, acciones, recursos y condiciones.

## Indicadores
- Permisos declarados por acción y recurso
- Restricciones de confianza y límites
- Indicios de amplitud o permisos fuera del alcance observado

## Interpretación
Revisar alcance y restricciones efectivas respecto a función autorizada.

## Ejemplo ilustrativo
Un rol de KB concede s3:* sobre todos los recursos. Es un indicio de amplitud, no prueba de que pueda ejercer todos los permisos.

**Acción posible:** Contrastar necesidad funcional y restricciones efectivas antes de limitar acciones o recursos.

## Limitaciones
La necesidad de negocio exige contexto humano.

[Documentación oficial de AWS](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)
[Colector en Data Lens v1](https://github.com/Monsalves/data-lens-v1/blob/main/backend/evaluation/report/security.py)

[Ficha en el portal](https://monsalves.github.io/data-lens-documentation/vertical/medicion/seg-04/) · [Catálogo](README.md)
