# ROT13 (`rot13`)

## Propósito
Text ROT13 The classic letter-rotation cipher

## Ficha técnica
- **ID:** `rot13`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/rot13`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `rot13.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `rot13.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
