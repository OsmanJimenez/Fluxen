# MIME Type Lookup (`mime-lookup`)

## Propósito
MIME Type Lookup Find the MIME type for an extension, or the reverse

## Ficha técnica
- **ID:** `mime-lookup`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/mime-lookup`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `mime-lookup.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `mime-lookup.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
