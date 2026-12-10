# Change PDF Password (`pdf-change-password`)

## Propósito
PDF Change PDF Password Replace the password or permissions of a protected PDF

## Ficha técnica
- **ID:** `pdf-change-password`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-change-password`
- **Arquetipo:** `file-workspace`
- **Estado:** Bloqueada (limitación técnica documentada)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-change-password.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-change-password.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Modificar contraseñas de PDF requiere soporte nativo de cifrado PDF (qpdf WASM).
