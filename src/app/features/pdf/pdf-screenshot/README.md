# PDF Screenshot (`pdf-screenshot`)

## Propósito
PDF PDF Screenshot Capture a region of a page as a crisp PNG

## Ficha técnica
- **ID:** `pdf-screenshot`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-screenshot`
- **Arquetipo:** `pdf-session`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-screenshot.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-screenshot.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
