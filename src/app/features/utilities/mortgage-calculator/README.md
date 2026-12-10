# Mortgage Calculator (`mortgage-calculator`)

## Propósito
Mortgage Calculator Monthly payment, total interest and amortization

## Ficha técnica
- **ID:** `mortgage-calculator`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/mortgage-calculator`
- **Arquetipo:** `calculator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `mortgage-calculator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `mortgage-calculator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
