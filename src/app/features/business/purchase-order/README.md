# Purchase Order Generator (`purchase-order`)

## Propósito
Purchase Order Generator Purchase orders to send to suppliers

## Ficha técnica
- **ID:** `purchase-order`
- **Dominio:** `business`
- **Ruta:** `/#/tool/purchase-order`
- **Arquetipo:** `business-doc`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `purchase-order.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `purchase-order.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
