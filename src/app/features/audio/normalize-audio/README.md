# Normalize Audio (`normalize-audio`)

## Propósito
Audio · Video Normalize Audio Raise the level so the loudest peak hits a target

## Ficha técnica
- **ID:** `normalize-audio`
- **Dominio:** `audio`
- **Ruta:** `/#/tool/normalize-audio`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `normalize-audio.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `normalize-audio.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
