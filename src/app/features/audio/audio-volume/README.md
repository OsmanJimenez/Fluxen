# Change Audio Volume (`audio-volume`)

## Propósito
Audio Change Audio Volume Make audio louder or quieter, with fades

## Ficha técnica
- **ID:** `audio-volume`
- **Dominio:** `audio`
- **Ruta:** `/#/tool/audio-volume`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- **Volumen (%)** (`gain`, tipo `range`, valor por defecto: `150`, unidad: %)

## Estructura de la feature
- `audio-volume.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `audio-volume.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
