# Line Counter (`line-counter`)

## Propósito
Text Line Counter Lines, blank lines and the longest line

## Ficha técnica
- **ID:** `line-counter`
- **Dominio:** `text`
- **Ruta:** `/#/tool/line-counter`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `line-counter.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `line-counter.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
