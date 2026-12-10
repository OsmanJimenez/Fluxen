# Audio Trimmer (`audio-trimmer`)

## Propósito
Audio Trimmer 100% local en tu navegador sin subir datos a servidores.

## Ficha técnica
- **ID:** `audio-trimmer`
- **Dominio:** `audio`
- **Ruta:** `/#/tool/audio-trimmer`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `audio-trimmer.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `audio-trimmer.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
