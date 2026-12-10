# Reading Time (`reading-time`)

## Propósito
Text Reading Time Estimate reading and speaking time

## Ficha técnica
- **ID:** `reading-time`
- **Dominio:** `text`
- **Ruta:** `/#/tool/reading-time`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `reading-time.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `reading-time.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
