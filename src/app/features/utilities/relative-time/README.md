# Relative Time (`relative-time`)

## Propósito
Relative Time “3 days ago” or “in 2 hours” for any date

## Ficha técnica
- **ID:** `relative-time`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/relative-time`
- **Arquetipo:** `calculator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `relative-time.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `relative-time.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
