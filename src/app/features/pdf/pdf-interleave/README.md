# Merge Front & Back Scans (`pdf-interleave`)

## Propósito
PDF Merge Front & Back Scans Interleave two PDFs: front 1, back 1, front 2…

## Ficha técnica
- **ID:** `pdf-interleave`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-interleave`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-interleave.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-interleave.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
