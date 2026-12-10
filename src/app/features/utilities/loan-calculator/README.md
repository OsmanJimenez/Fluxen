# Loan Calculator (`loan-calculator`)

## Propósito
Loan Calculator Monthly payment, total interest and amortization

## Ficha técnica
- **ID:** `loan-calculator`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/loan-calculator`
- **Arquetipo:** `calculator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `loan-calculator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `loan-calculator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
