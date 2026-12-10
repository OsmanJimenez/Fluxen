# Simple Bill Generator (`bill-generator`)

## Propósito
Simple Bill Generator A quick bill for a customer

## Ficha técnica
- **ID:** `bill-generator`
- **Dominio:** `business`
- **Ruta:** `/#/tool/bill-generator`
- **Arquetipo:** `business-doc`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `bill-generator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `bill-generator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
