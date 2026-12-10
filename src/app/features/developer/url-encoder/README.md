# URL Encoder (`url-encoder`)

## Propósito
Text URL Encoder Percent-encode text and parse query strings

## Ficha técnica
- **ID:** `url-encoder`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/url-encoder`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `url-encoder.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `url-encoder.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
