# Stereo ↔ Mono (`stereo-to-mono`)

## Propósito
Audio · Video Stereo ↔ Mono Mix to mono, duplicate to stereo, swap or extract channels

## Ficha técnica
- **ID:** `stereo-to-mono`
- **Dominio:** `audio`
- **Ruta:** `/#/tool/stereo-to-mono`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `stereo-to-mono.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `stereo-to-mono.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
