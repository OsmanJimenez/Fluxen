# Remove Silence (`remove-silence`)

## Propósito
Audio · Video Remove Silence Cut long pauses and trim silent starts and ends

## Ficha técnica
- **ID:** `remove-silence`
- **Dominio:** `audio`
- **Ruta:** `/#/tool/remove-silence`
- **Arquetipo:** `file-workspace`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `*`
- **Formatos de salida:** `bin`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `remove-silence.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `remove-silence.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
