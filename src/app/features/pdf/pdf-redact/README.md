# PDF Redact (`pdf-redact`)

## Propósito
PDF Redact PDF (secure) Black out text so it’s truly removed, search or draw, then flatten

## Ficha técnica
- **ID:** `pdf-redact`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-redact`
- **Arquetipo:** `file-workspace`
- **Estado:** Bloqueada (limitación técnica documentada)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-redact.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-redact.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- La censura irreversible de PDF requiere rasterización selectiva por coordenadas interactivas aún en desarrollo.
