# EAN-13 Barcode (`ean-barcode`)

## Propósito
EAN-13 Barcode Retail product barcodes with automatic check digit

## Ficha técnica
- **ID:** `ean-barcode`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/ean-barcode`
- **Arquetipo:** `generator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `ean-barcode.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `ean-barcode.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
