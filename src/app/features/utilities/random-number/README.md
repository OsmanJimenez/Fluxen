# Random Number Generator (`random-number`)

## Propósito
Random Number Generator Secure random numbers in any range, unique or sorted

## Ficha técnica
- **ID:** `random-number`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/random-number`
- **Arquetipo:** `calculator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `random-number.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `random-number.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
