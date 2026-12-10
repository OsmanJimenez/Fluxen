# Duration Calculator (`duration-calculator`)

## Propósito
Duration Calculator Add durations like 1h 30m + 2:20:00, convert to ISO 8601

## Ficha técnica
- **ID:** `duration-calculator`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/duration-calculator`
- **Arquetipo:** `calculator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `duration-calculator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `duration-calculator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
