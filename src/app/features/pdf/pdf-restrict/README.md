# Restrict PDF Permissions (`pdf-restrict`)

## Propósito
PDF Restrict PDF Permissions Block copying, editing or printing without an open password

## Ficha técnica
- **ID:** `pdf-restrict`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-restrict`
- **Arquetipo:** `file-workspace`
- **Estado:** Bloqueada (limitación técnica documentada)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-restrict.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-restrict.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Aplicar permisos criptográficos PDF requiere soporte nativo de cifrado PDF (qpdf WASM).
