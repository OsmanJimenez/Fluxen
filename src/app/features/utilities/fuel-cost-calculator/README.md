# Fuel Cost Calculator (`fuel-cost-calculator`)

## Propósito
Fuel Cost Calculator Trip fuel cost from distance, economy and price

## Ficha técnica
- **ID:** `fuel-cost-calculator`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/fuel-cost-calculator`
- **Arquetipo:** `calculator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `fuel-cost-calculator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `fuel-cost-calculator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
