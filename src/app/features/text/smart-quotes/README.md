# Smart Quotes to Straight (`smart-quotes`)

## Propósito
Text Smart Quotes to Straight Replace curly quotes and apostrophes with straight ones

## Ficha técnica
- **ID:** `smart-quotes`
- **Dominio:** `text`
- **Ruta:** `/#/tool/smart-quotes`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `smart-quotes.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `smart-quotes.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
