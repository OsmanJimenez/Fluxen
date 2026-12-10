# Timesheet to Invoice (`invoice-hours`)

## Propósito
Timesheet to Invoice Turn hours × rate into an invoice

## Ficha técnica
- **ID:** `invoice-hours`
- **Dominio:** `business`
- **Ruta:** `/#/tool/invoice-hours`
- **Arquetipo:** `business-doc`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `invoice-hours.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `invoice-hours.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
