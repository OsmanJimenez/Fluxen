# Working Days Calculator (`working-days`)

## Propósito
Working Days Calculator Business days between dates, skipping weekends and holidays

## Ficha técnica
- **ID:** `working-days`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/working-days`
- **Arquetipo:** `calculator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `working-days.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `working-days.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
