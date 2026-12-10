# URL Decoder (`url-decoder`)

## Propósito
Text URL Decoder Decode percent-encoded URLs and parameters

## Ficha técnica
- **ID:** `url-decoder`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/url-decoder`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `url-decoder.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `url-decoder.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
