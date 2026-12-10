# Thread Splitter (`thread-splitter`)

## Propósito
Text Thread Splitter Split long text into numbered posts for X, Threads, Bluesky or Mastodon

## Ficha técnica
- **ID:** `thread-splitter`
- **Dominio:** `social`
- **Ruta:** `/#/tool/thread-splitter`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `thread-splitter.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `thread-splitter.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
