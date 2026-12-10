# Character Counter (`character-counter`)

## Propósito
Text Character Counter Characters with and without spaces, bytes

## Ficha técnica
- **ID:** `character-counter`
- **Dominio:** `text`
- **Ruta:** `/#/tool/character-counter`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `character-counter.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `character-counter.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
