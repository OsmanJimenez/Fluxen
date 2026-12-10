# Find & Replace (`find-replace`)

## Propósito
Text Find & Replace Replace text with plain or regex search

## Ficha técnica
- **ID:** `find-replace`
- **Dominio:** `text`
- **Ruta:** `/#/tool/find-replace`
- **Arquetipo:** `text-transform`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `find-replace.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `find-replace.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
