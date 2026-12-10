# Protect PDF (`pdf-protect`)

## Propósito
PDF Protect PDF Encrypt a PDF with a password (AES-256)

## Ficha técnica
- **ID:** `pdf-protect`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-protect`
- **Arquetipo:** `file-workspace`
- **Estado:** Bloqueada (limitación técnica documentada)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-protect.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-protect.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- El cifrado estándar AES-256 de PDF requiere un motor WASM dedicado (qpdf) no empaquetado. Usa «Encrypt File» para cifrado local real AES-256-GCM.
