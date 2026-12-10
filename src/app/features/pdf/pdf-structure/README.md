# PDF Structure Inspector (`pdf-structure`)

## Propósito
PDF PDF Structure Inspector Version, pages, fonts, attachments, color spaces and annotations

## Ficha técnica
- **ID:** `pdf-structure`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-structure`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `pdf`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-structure.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-structure.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
