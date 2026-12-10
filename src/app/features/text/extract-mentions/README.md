# Extract Mentions (`extract-mentions`)

## Propósito
Text Extract Mentions Collect @mentions from posts

## Ficha técnica
- **ID:** `extract-mentions`
- **Dominio:** `text`
- **Ruta:** `/#/tool/extract-mentions`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `extract-mentions.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `extract-mentions.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
