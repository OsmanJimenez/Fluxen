# Audio Inspector (`audio-inspector`)

## Propósito
Audio Inspector 100% local en tu navegador sin subir datos a servidores.

## Ficha técnica
- **ID:** `audio-inspector`
- **Dominio:** `audio`
- **Ruta:** `/#/tool/audio-inspector`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `audio-inspector.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `audio-inspector.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
