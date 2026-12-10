# URL Parser (`url-parser`)

## Propósito
Text URL Parser Break a URL into protocol, host, path, query and fragment

## Ficha técnica
- **ID:** `url-parser`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/url-parser`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `url-parser.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `url-parser.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
