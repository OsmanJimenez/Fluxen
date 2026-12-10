# Date Difference (`date-difference`)

## Propósito
Date Difference Days, weeks and business days between dates

## Ficha técnica
- **ID:** `date-difference`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/date-difference`
- **Arquetipo:** `calculator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `date-difference.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `date-difference.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
