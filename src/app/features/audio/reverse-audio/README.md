# Reverse Audio (`reverse-audio`)

## Propósito
Audio · Video Reverse Audio Play a recording backwards

## Ficha técnica
- **ID:** `reverse-audio`
- **Dominio:** `audio`
- **Ruta:** `/#/tool/reverse-audio`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `reverse-audio.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `reverse-audio.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
