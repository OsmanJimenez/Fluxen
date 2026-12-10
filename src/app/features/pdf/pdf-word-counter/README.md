# PDF Word Counter (`pdf-word-counter`)

## Propósito
PDF PDF Word Counter Words, characters, reading time and per-page counts

## Ficha técnica
- **ID:** `pdf-word-counter`
- **Dominio:** `pdf`
- **Ruta:** `/#/tool/pdf-word-counter`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `pdf`
- **Formatos de salida:** `json`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pdf-word-counter.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pdf-word-counter.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
