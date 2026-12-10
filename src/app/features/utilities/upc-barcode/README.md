# UPC-A Barcode (`upc-barcode`)

## Propósito
UPC-A Barcode US/Canada retail barcodes

## Ficha técnica
- **ID:** `upc-barcode`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/upc-barcode`
- **Arquetipo:** `generator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `upc-barcode.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `upc-barcode.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
