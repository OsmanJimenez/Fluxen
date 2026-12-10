# Barcode Generator (`barcode-generator`)

## Propósito
Barcode Generator Code 128, EAN-13, UPC-A, EAN-8 and Code 39

## Ficha técnica
- **ID:** `barcode-generator`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/barcode-generator`
- **Arquetipo:** `generator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `barcode-generator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `barcode-generator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
