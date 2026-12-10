# PIN Generator (`pin-generator`)

## Propósito
PIN Generator Random numeric PINs

## Ficha técnica
- **ID:** `pin-generator`
- **Dominio:** `security`
- **Ruta:** `/#/tool/pin-generator`
- **Arquetipo:** `generator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `pin-generator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `pin-generator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
