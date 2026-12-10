# World Clock (`world-clock`)

## Propósito
World Clock Current time across cities and time zones

## Ficha técnica
- **ID:** `world-clock`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/world-clock`
- **Arquetipo:** `calculator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `world-clock.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `world-clock.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
