# Week Number (`week-number`)

## Propósito
Week Number ISO week number, day of year and week date ranges

## Ficha técnica
- **ID:** `week-number`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/week-number`
- **Arquetipo:** `calculator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `week-number.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `week-number.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
