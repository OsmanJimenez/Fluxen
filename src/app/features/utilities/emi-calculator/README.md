# EMI Calculator (`emi-calculator`)

## Propósito
EMI Calculator Equated monthly installment for any loan

## Ficha técnica
- **ID:** `emi-calculator`
- **Dominio:** `utilities`
- **Ruta:** `/#/tool/emi-calculator`
- **Arquetipo:** `calculator`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** Sí

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `emi-calculator.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `emi-calculator.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Procesamiento 100 % local en tu dispositivo.
